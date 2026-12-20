// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import type { ComponentProps, ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { configureShared } from "@/config/shared-config";
import useSocket from "@/hooks/useSocket";
import { createFakeSocket, type FakeSocket } from "@/testing/fake-socket";
import { AuthContext } from "./auth.context";
import { SocketProvider } from "./socket.context";

const io = vi.hoisted(() => vi.fn());
vi.mock("socket.io-client", () => ({ default: io }));

type AuthValue = ComponentProps<typeof AuthContext.Provider>["value"];

const sockets: FakeSocket[] = [];
const latest = () => sockets.at(-1)!;

const authenticateUser = vi.fn<() => Promise<void>>();
let user: { uuid: string } | null;

const wrapper = ({ children }: { children: ReactNode }) => (
  <AuthContext.Provider
    value={{ user, authenticateUser } as unknown as AuthValue}
  >
    <SocketProvider>{children}</SocketProvider>
  </AuthContext.Provider>
);

const setup = () => renderHook(() => useSocket(), { wrapper });

const unauthorized = () =>
  act(async () => latest().receive("connect_error", new Error("UNAUTHORIZED")));

describe("SocketProvider", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    sockets.length = 0;
    user = { uuid: "user-1" };
    authenticateUser.mockResolvedValue();
    io.mockImplementation(() => {
      const socket = createFakeSocket({ connected: false });
      sockets.push(socket);
      return socket;
    });
  });

  afterEach(() => vi.useRealTimers());

  it("connects with the session cookie and never stops trying", () => {
    configureShared({
      apiUrl: "https://api.example.com",
      socketUrl: "wss://socket.example.com",
      clientVersion: "1.2.3",
    });

    const { result } = setup();

    expect(io).toHaveBeenCalledExactlyOnceWith(
      "wss://socket.example.com/remote-control",
      expect.objectContaining({
        withCredentials: true,
        reconnectionAttempts: Infinity,
        reconnectionDelayMax: 5_000,
        extraHeaders: {
          "Edream-Client-Type": "react",
          "Edream-Client-Version": "1.2.3",
        },
      }),
    );
    expect(result.current.socket).toBe(latest());
  });

  it("has no socket while nobody is signed in", () => {
    user = null;
    const { result } = setup();

    expect(io).not.toHaveBeenCalled();
    expect(result.current).toMatchObject({ socket: null, isConnected: false });
  });

  it("keeps the socket when the same user is loaded again", () => {
    const { rerender } = setup();
    user = { uuid: "user-1" };
    rerender();

    expect(io).toHaveBeenCalledTimes(1);
    expect(latest().disconnect).not.toHaveBeenCalled();
  });

  it("closes the socket on logout, and opens a new one for another user", () => {
    const { result, rerender } = setup();
    const first = latest();

    user = null;
    rerender();
    expect(first.disconnect).toHaveBeenCalledTimes(1);
    expect(first.removeAllListeners).toHaveBeenCalledTimes(1);
    expect(result.current.socket).toBeNull();

    user = { uuid: "user-2" };
    rerender();
    expect(io).toHaveBeenCalledTimes(2);
    expect(result.current.socket).toBe(latest());
  });

  it("is connected while both the socket and the browser are", () => {
    const onLine = vi.spyOn(navigator, "onLine", "get").mockReturnValue(true);
    const { result } = setup();
    expect(result.current.isConnected).toBe(false);

    latest().connected = true;
    act(() => latest().receive("connect"));
    expect(result.current.isConnected).toBe(true);

    onLine.mockReturnValue(false);
    act(() => void window.dispatchEvent(new Event("offline")));
    expect(result.current.isConnected).toBe(false);
    onLine.mockRestore();
  });

  it("shares which devices are connected, and ignores a bad count", () => {
    const { result } = setup();

    act(() =>
      latest().receive("client_presence", {
        connectedDevices: 2,
        hasWebPlayer: true,
      }),
    );
    expect(result.current).toMatchObject({
      connectedDevicesCount: 2,
      hasWebPlayer: true,
    });

    act(() => latest().receive("client_presence", { connectedDevices: -1 }));
    expect(result.current).toMatchObject({
      connectedDevicesCount: 0,
      hasWebPlayer: false,
    });
  });

  describe("when the server refuses the cookie", () => {
    it("refreshes the session, then connects", async () => {
      setup();
      await unauthorized();

      expect(authenticateUser).toHaveBeenCalledTimes(1);
      expect(latest().connect).toHaveBeenCalledTimes(1);
      expect(authenticateUser.mock.invocationCallOrder[0]).toBeLessThan(
        latest().connect.mock.invocationCallOrder[0]!,
      );
    });

    it("leaves other errors to the reconnection of socket.io", async () => {
      setup();
      await act(async () =>
        latest().receive("connect_error", new Error("timeout")),
      );

      expect(authenticateUser).not.toHaveBeenCalled();
    });

    it("refreshes one at a time, and not again within 10 seconds", async () => {
      let finish: () => void = () => undefined;
      authenticateUser.mockReturnValueOnce(
        new Promise((resolve) => {
          finish = resolve;
        }),
      );
      setup();
      // Past the cooldown: only the running refresh holds the second one back.
      await unauthorized();
      await act(() => vi.advanceTimersByTimeAsync(30_000));
      await unauthorized();
      expect(authenticateUser).toHaveBeenCalledTimes(1);

      await act(async () => finish());
      await unauthorized();
      expect(authenticateUser).toHaveBeenCalledTimes(1);

      await act(() => vi.advanceTimersByTimeAsync(10_000));
      await unauthorized();
      expect(authenticateUser).toHaveBeenCalledTimes(2);
    });
  });

  describe("coming back to the page", () => {
    it.each([
      ["focus", () => window.dispatchEvent(new Event("focus"))],
      ["online", () => window.dispatchEvent(new Event("online"))],
      ["visible", () => document.dispatchEvent(new Event("visibilitychange"))],
    ])("connects at once on %s, if needed", (_name, comeBack) => {
      const { unmount } = setup();
      const socket = latest();

      act(() => void comeBack());
      expect(socket.connect).toHaveBeenCalledTimes(1);

      socket.connected = true;
      act(() => void comeBack());
      expect(socket.connect).toHaveBeenCalledTimes(1);

      socket.connected = false;
      unmount();
      comeBack();
      expect(socket.connect).toHaveBeenCalledTimes(1);
    });
  });
});
