// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ComponentProps, ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { dreamKeys } from "@/api/dream/dream.keys";
import { userKeys } from "@/api/user/user.keys";
import { SocketContext } from "@/context/socket.context";
import { fakeApi } from "@/testing/fake-api";
import {
  asSocket,
  createFakeSocket,
  type FakeSocket,
} from "@/testing/fake-socket";
import { useDreamRooms } from "./useDreamRooms";
import { type JobUpdate, useJobTracking } from "./useJobTracking";

const toast = vi.hoisted(() => ({ error: vi.fn() }));
vi.mock("react-toastify", () => ({ toast }));

type SocketValue = ComponentProps<typeof SocketContext.Provider>["value"];

let socket: FakeSocket;
let isConnected: boolean;
let queryClient: QueryClient;
let api: ReturnType<typeof fakeApi>;

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <SocketContext.Provider
      value={{ socket: asSocket(socket), isConnected } as SocketValue}
    >
      {children}
    </SocketContext.Provider>
  </QueryClientProvider>
);

const dreamIs = (dream: Record<string, unknown>) => {
  api.mockImplementation(({ url }) => ({
    success: true,
    data: { dream: { uuid: url.split("/").pop(), ...dream } },
  }));
};

const flush = (ms = 0) => act(() => vi.advanceTimersByTimeAsync(ms));

const emitted = (event: string) =>
  socket.emit.mock.calls
    .filter(([name]) => name === event)
    .map(([, uuid]) => uuid as string);

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
  socket = createFakeSocket();
  isConnected = true;
  queryClient = new QueryClient();
  api = fakeApi();
});

afterEach(() => {
  queryClient.clear();
  vi.useRealTimers();
});

describe("useJobTracking", () => {
  const track = ({ toastFailures = false } = {}) => {
    const statuses = new Map<string, string>([["dream-1", "queue"]]);
    const onUpdate = vi.fn((uuid: string, { status }: JobUpdate) => {
      if (status) statuses.set(uuid, status);
    });
    const view = renderHook(
      () =>
        useJobTracking({
          pendingUuids: ["dream-1"],
          getStatus: (uuid) => statuses.get(uuid),
          onUpdate,
          reconcile: { intervalMs: 30_000, disconnectedIntervalMs: 5_000 },
          toastFailures,
        }),
      { wrapper },
    );
    return { ...view, statuses, onUpdate };
  };

  const receive = (event: Record<string, unknown>) =>
    act(async () =>
      socket.receive("job:progress", { dream_uuid: "dream-1", ...event }),
    );

  beforeEach(() => dreamIs({ status: "queue" }));

  it("passes on progress from the socket", async () => {
    const { onUpdate } = track();
    await flush();
    onUpdate.mockClear();

    await receive({
      status: "IN_PROGRESS",
      stage: "rendering",
      progress: 40,
      preview_frame: "frame",
    });

    expect(onUpdate).toHaveBeenCalledExactlyOnceWith("dream-1", {
      status: "processing",
      previousStatus: "queue",
      progress: 40,
      stage: "rendering",
      previewFrame: "frame",
    });
  });

  it("ignores dreams it does not track", async () => {
    const { onUpdate } = track();
    await flush();
    onUpdate.mockClear();

    await receive({ dream_uuid: "other", status: "COMPLETED" });
    await receive({ dream_uuid: undefined, status: "COMPLETED" });

    expect(onUpdate).not.toHaveBeenCalled();
  });

  it("is not done while the video is still being ingested", async () => {
    const { statuses } = track();
    await flush();

    await receive({ status: "COMPLETED", stage: "ingesting" });

    expect(statuses.get("dream-1")).toBe("processing");
  });

  it("does not go back when events come late", async () => {
    const { statuses } = track();
    await flush();

    await receive({ status: "COMPLETED", stage: "completed" });
    await receive({ status: "IN_QUEUE", stage: "queued" });

    expect(statuses.get("dream-1")).toBe("processed");
  });

  it("loads the dream and the credits again once, when the job ends", async () => {
    track();
    await flush();
    const invalidate = vi.spyOn(queryClient, "invalidateQueries");

    await receive({ status: "IN_PROGRESS" });
    expect(invalidate).not.toHaveBeenCalled();

    await receive({ status: "COMPLETED" });
    await receive({ status: "COMPLETED" });

    expect(invalidate.mock.calls.map(([filters]) => filters)).toEqual([
      { queryKey: dreamKeys.detail("dream-1") },
      { queryKey: userKeys.all() },
    ]);
  });

  it("learns from polling what the socket missed", async () => {
    const { statuses } = track();
    await flush();
    dreamIs({ status: "processed" });

    await flush(29_000);
    expect(statuses.get("dream-1")).toBe("queue");
    await flush(2_000);
    expect(statuses.get("dream-1")).toBe("processed");
  });

  it("polls more often while the socket is down", async () => {
    isConnected = false;
    const { statuses } = track();
    await flush();
    dreamIs({ status: "processed" });

    await flush(6_000);

    expect(statuses.get("dream-1")).toBe("processed");
  });

  it("shows why a job failed, if asked to", async () => {
    const error = "The prompt was refused";
    track({ toastFailures: true });
    await flush();
    dreamIs({ status: "failed", error });

    await receive({ status: "FAILED" });
    await flush();

    expect(toast.error).toHaveBeenCalledExactlyOnceWith(error);
  });

  it("is silent about a failure otherwise", async () => {
    track();
    await flush();
    dreamIs({ status: "failed", error: "The prompt was refused" });

    await receive({ status: "FAILED" });
    await flush();

    expect(toast.error).not.toHaveBeenCalled();
  });

  it("stops listening when the page closes", async () => {
    const { unmount } = track();
    await flush();
    unmount();

    expect(socket.listenerCount("job:progress")).toBe(0);
    expect(socket.listenerCount("connect")).toBe(0);
  });
});

describe("useDreamRooms", () => {
  const rooms = (uuids: string[]) =>
    renderHook((props: string[]) => useDreamRooms(props), {
      wrapper,
      initialProps: uuids,
    });

  it("joins new dreams and leaves finished ones", () => {
    const { rerender, unmount } = rooms(["a", "b", "a"]);
    expect(emitted("join_dream_room")).toEqual(["a", "b"]);

    rerender(["b", "c"]);
    expect(emitted("join_dream_room")).toEqual(["a", "b", "c"]);
    expect(emitted("leave_dream_room")).toEqual(["a"]);

    unmount();
    expect(emitted("leave_dream_room")).toEqual(["a", "b", "c"]);
  });

  it("stays in a room until the last part of the page leaves it", () => {
    const first = rooms(["a"]);
    const second = rooms(["a"]);
    expect(emitted("join_dream_room")).toEqual(["a"]);

    first.unmount();
    expect(emitted("leave_dream_room")).toEqual([]);
    second.unmount();
    expect(emitted("leave_dream_room")).toEqual(["a"]);
  });

  it("joins again after a reconnect, which starts without rooms", () => {
    socket.connected = false;
    rooms(["a", "b"]);
    expect(emitted("join_dream_room")).toEqual([]);

    socket.connected = true;
    socket.receive("connect");
    expect(emitted("join_dream_room")).toEqual(["a", "b"]);
  });
});
