import type { Socket } from "socket.io-client";
import { vi } from "vitest";

type Listener = (...args: unknown[]) => void;

/** A socket that goes nowhere; `receive` plays an event from the server. */
export const createFakeSocket = ({ connected = true } = {}) => {
  const listeners = new Map<string, Set<Listener>>();

  return {
    connected,
    emit: vi.fn(),
    connect: vi.fn(),
    disconnect: vi.fn(),
    on(event: string, listener: Listener) {
      listeners.set(
        event,
        (listeners.get(event) ?? new Set<Listener>()).add(listener),
      );
    },
    off(event: string, listener: Listener) {
      listeners.get(event)?.delete(listener);
    },
    removeAllListeners: vi.fn(() => listeners.clear()),
    listenerCount: (event: string) => listeners.get(event)?.size ?? 0,
    receive(event: string, ...args: unknown[]) {
      listeners.get(event)?.forEach((listener) => listener(...args));
    },
  };
};

export type FakeSocket = ReturnType<typeof createFakeSocket>;

export const asSocket = (socket: FakeSocket) => socket as unknown as Socket;
