import {
  QueryClient,
  QueryObserver,
  onlineManager,
} from "@tanstack/react-query";
import { AxiosError } from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";
import { axiosClient } from "@/client/axios.client";
import { SESSION_CHECK_TIMEOUT_MS } from "@/utils/session-check.util";
import {
  authenticatedUserQuery,
  initialSessionQuery,
} from "./useAuthenticateUser";

describe("authenticatedUserQuery", () => {
  const client = new QueryClient();

  afterEach(() => {
    client.clear();
    onlineManager.setOnline(true);
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("checks the session with a timeout even when the network flag is stale", async () => {
    onlineManager.setOnline(false);
    const get = vi.spyOn(axiosClient, "get").mockResolvedValue({ data: {} });

    await client.query(initialSessionQuery());

    expect(get).toHaveBeenCalledWith(
      "/v2/auth/authenticate",
      expect.objectContaining({
        timeout: SESSION_CHECK_TIMEOUT_MS,
        skipUnauthorizedHandler: true,
      }),
    );
  });

  it("shows a cold start as offline only after a failed request and recovers on success", async () => {
    vi.stubGlobal("navigator", { onLine: false });
    const get = vi
      .spyOn(axiosClient, "get")
      .mockRejectedValueOnce(new AxiosError("Network Error"))
      .mockResolvedValueOnce({ data: { success: true } });
    const changes: boolean[] = [];
    const unsubscribe = onlineManager.subscribe((online) =>
      changes.push(online),
    );
    try {
      await client.query({ ...initialSessionQuery(), retryDelay: 0 });
      expect(get).toHaveBeenCalledTimes(2);
      expect(changes).toEqual([false, true]);
    } finally {
      unsubscribe();
    }
  });

  it("cancels a pending refresh before a new session check on remount", async () => {
    const get = vi
      .spyOn(axiosClient, "get")
      .mockImplementationOnce(() => new Promise(() => {}))
      .mockResolvedValueOnce({ data: { success: true } });
    const observer = new QueryObserver(client, {
      ...authenticatedUserQuery(),
      enabled: false,
    });
    const unsubscribe = observer.subscribe(() => undefined);
    const refresh = observer.refetch();
    const config = get.mock.calls[0]?.[1];
    unsubscribe();

    expect(config?.signal?.aborted).toBe(true);
    expect(config?.timeout).toBe(SESSION_CHECK_TIMEOUT_MS);
    await refresh;
    await expect(client.query(initialSessionQuery())).resolves.toEqual({
      success: true,
    });
    expect(get).toHaveBeenCalledTimes(2);
  });
});
