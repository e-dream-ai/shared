// @vitest-environment jsdom
import {
  onlineManager,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { axiosClient } from "@/client/axios.client";
import useAuth from "@/hooks/useAuth";
import { failWith, fakeApi, networkError } from "@/testing/fake-api";
import type { User } from "@/types/auth.types";
import { AuthProvider } from "./auth.context";

const toast = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }));
vi.mock("react-toastify", () => ({ toast }));
vi.mock("react-i18next", () => {
  const t = (key: string) => key;
  return { useTranslation: () => ({ t }) };
});

const AUTHENTICATE = "/v2/auth/authenticate";
const LOGOUT = "/v2/auth/logout";

const sessionOf = (uuid: string, name = uuid) => ({
  success: true,
  data: { user: { uuid, name } as User },
});

const setup = () => {
  const queryClient = new QueryClient();
  const onLogin = vi.fn();
  const onLogoutSuccess = vi.fn();
  const onUnauthorized = vi.fn();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <AuthProvider
        onLogin={onLogin}
        onLogoutSuccess={onLogoutSuccess}
        onUnauthorized={onUnauthorized}
      >
        {children}
      </AuthProvider>
    </QueryClientProvider>
  );
  const view = renderHook(() => useAuth(), { wrapper });
  return { ...view, queryClient, onLogin, onLogoutSuccess, onUnauthorized };
};

const signedIn = async () => {
  const view = setup();
  await waitFor(() => expect(view.result.current.user?.uuid).toBe("user-1"));
  return view;
};

describe("AuthProvider", () => {
  let api: ReturnType<typeof fakeApi>;

  beforeEach(() => {
    vi.clearAllMocks();
    api = fakeApi();
    api.mockReturnValue(sessionOf("user-1"));
  });

  afterEach(() => {
    vi.useRealTimers();
    onlineManager.setOnline(true);
  });

  describe("opening a page", () => {
    it("loads until the session is checked, then has the user", async () => {
      const { result, onLogin } = setup();
      expect(result.current).toMatchObject({ user: null, isLoading: true });

      await waitFor(() => expect(result.current.isLoading).toBe(false));

      expect(result.current.user?.uuid).toBe("user-1");
      expect(onLogin).toHaveBeenCalledTimes(1);
    });

    it("has no user without a session, and does not call that expired", async () => {
      api.mockReturnValue(failWith(401));
      const { result, onUnauthorized } = setup();

      await waitFor(() => expect(result.current.isLoading).toBe(false));

      expect(result.current).toMatchObject({
        user: null,
        isSessionExpired: false,
      });
      expect(onUnauthorized).not.toHaveBeenCalled();
    });

    it("keeps loading while the backend can't be reached (4158fc2)", async () => {
      vi.useFakeTimers();
      api.mockRejectedValueOnce(networkError());
      api.mockReturnValueOnce(failWith(503));
      const { result } = setup();

      await act(() => vi.advanceTimersByTimeAsync(500));
      expect(result.current).toMatchObject({ user: null, isLoading: true });

      await act(() => vi.advanceTimersByTimeAsync(5_000));
      expect(result.current.isLoading).toBe(false);
      expect(result.current.user?.uuid).toBe("user-1");
    });
  });

  describe("a request that answers 401", () => {
    it("ends the session, once for several requests", async () => {
      const { result, queryClient, onUnauthorized } = await signedIn();
      queryClient.setQueryData(["private"], "data");
      api.mockReturnValue(failWith(401));

      await act(async () => {
        await Promise.allSettled([
          axiosClient.get("/v1/dream/1"),
          axiosClient.get("/v1/dream/2"),
        ]);
      });

      expect(result.current).toMatchObject({
        user: null,
        isSessionExpired: true,
      });
      expect(queryClient.getQueryData(["private"])).toBeUndefined();
      expect(onUnauthorized).toHaveBeenCalledTimes(1);
    });

    it("still fails for the code that sent it", async () => {
      await signedIn();
      api.mockReturnValue(failWith(401));

      await act(async () => {
        await expect(axiosClient.get("/v1/dream/1")).rejects.toMatchObject({
          response: { status: 401 },
        });
      });
    });

    it("is not any other error", async () => {
      const { result, onUnauthorized } = await signedIn();
      api.mockReturnValue(failWith(403));

      await act(async () => {
        await axiosClient.get("/v1/dream/1").catch(() => undefined);
      });

      expect(result.current.user?.uuid).toBe("user-1");
      expect(onUnauthorized).not.toHaveBeenCalled();
    });

    it("is over after signing in again", async () => {
      const { result } = await signedIn();
      api.mockReturnValue(failWith(401));
      await act(async () => {
        await axiosClient.get("/v1/dream/1").catch(() => undefined);
      });

      act(() => result.current.login(sessionOf("user-2").data.user));

      expect(result.current.user?.uuid).toBe("user-2");
      expect(result.current.isSessionExpired).toBe(false);
    });
  });

  describe("refreshing the session", () => {
    it("takes the new user data", async () => {
      const { result } = await signedIn();
      api.mockReturnValue(sessionOf("user-1", "New name"));

      await act(() => result.current.authenticateUser());

      expect(result.current.user?.name).toBe("New name");
    });

    it("keeps the user, and the open editor, when the backend can't be reached (61abdcf)", async () => {
      const { result, onUnauthorized } = await signedIn();

      api.mockRejectedValueOnce(networkError());
      await act(() => result.current.authenticateUser());
      api.mockReturnValueOnce(failWith(503));
      await act(() => result.current.authenticateUser());

      expect(result.current).toMatchObject({
        user: { uuid: "user-1" },
        isLoading: false,
        isSessionExpired: false,
      });
      expect(onUnauthorized).not.toHaveBeenCalled();
    });

    it("runs when the browser is back online", async () => {
      await signedIn();
      act(() => onlineManager.setOnline(false));
      expect(api).toHaveBeenCalledTimes(1);

      await act(async () => onlineManager.setOnline(true));

      expect(api).toHaveBeenCalledTimes(2);
    });

    it("does not bring back a user who logged out meanwhile", async () => {
      const { result } = await signedIn();
      let answer: (session: unknown) => void = () => undefined;
      api.mockReturnValueOnce(
        new Promise((resolve) => {
          answer = resolve;
        }),
      );

      await act(async () => {
        const refresh = result.current.authenticateUser();
        await result.current.logout();
        answer(sessionOf("user-1"));
        await refresh;
      });

      expect(result.current.user).toBeNull();
    });
  });

  describe("logging out", () => {
    it("ends the session on the backend and forgets all data", async () => {
      const { result, queryClient, onLogoutSuccess } = await signedIn();
      queryClient.setQueryData(["private"], "data");
      api.mockReturnValue({ success: true });

      await act(() => result.current.logout({ callFetchLogout: true }));

      expect(api).toHaveBeenLastCalledWith(
        expect.objectContaining({ method: "POST", url: LOGOUT }),
      );
      expect(result.current.user).toBeNull();
      expect(queryClient.getQueryData(["private"])).toBeUndefined();
      expect(onLogoutSuccess).toHaveBeenCalledTimes(1);
      expect(toast.success).toHaveBeenCalledTimes(1);
    });

    it("says so when the backend could not end the session", async () => {
      const { result, onLogoutSuccess } = await signedIn();
      api.mockImplementation(({ url }) =>
        url === AUTHENTICATE ? sessionOf("user-1") : failWith(500),
      );

      await act(() => result.current.logout({ callFetchLogout: true }));

      expect(toast.error).toHaveBeenCalledTimes(1);
      expect(onLogoutSuccess).not.toHaveBeenCalled();
      expect(result.current.user).toBeNull();
    });
  });
});
