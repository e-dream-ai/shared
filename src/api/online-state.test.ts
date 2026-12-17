import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { onlineManager, QueryClient } from "@tanstack/react-query";
import { watchOnlineState } from "./online-state";

describe("watchOnlineState", () => {
  let win: EventTarget;
  let doc: EventTarget & { hidden: boolean };
  let nav: { onLine: boolean };
  let client: QueryClient;

  beforeEach(() => {
    win = new EventTarget();
    doc = Object.assign(new EventTarget(), { hidden: false });
    nav = { onLine: true };
    vi.stubGlobal("window", win);
    vi.stubGlobal("document", doc);
    vi.stubGlobal("navigator", nav);
    onlineManager.setEventListener(watchOnlineState);
    client = new QueryClient();
    client.mount();
  });

  afterEach(() => {
    client.unmount();
    client.clear();
    onlineManager.setOnline(true);
    vi.unstubAllGlobals();
  });

  it("uses explicit network events even if the browser reports a stale value", () => {
    win.dispatchEvent(new Event("offline"));
    expect(onlineManager.isOnline()).toBe(false);

    nav.onLine = false;
    win.dispatchEvent(new Event("online"));
    expect(onlineManager.isOnline()).toBe(true);
  });

  it("does not pause queries on a negative connectivity hint", async () => {
    client.unmount();
    nav.onLine = false;
    client.mount();
    win.dispatchEvent(new Event("focus"));
    win.dispatchEvent(new Event("pageshow"));
    doc.dispatchEvent(new Event("visibilitychange"));

    expect(onlineManager.isOnline()).toBe(true);
    await expect(
      client.query({ queryKey: ["projects"], queryFn: () => 1 }),
    ).resolves.toBe(1);
  });

  it.each(["focus", "pageshow", "visibilitychange"])(
    "resumes paused queries on %s after a missed online event",
    async (event) => {
      nav.onLine = false;
      win.dispatchEvent(new Event("offline"));
      const queryKey = ["projects"];
      const pending = client.query({ queryKey, queryFn: () => 1 });
      expect(client.getQueryState(queryKey)?.fetchStatus).toBe("paused");

      nav.onLine = true;
      const target = event === "visibilitychange" ? doc : win;
      target.dispatchEvent(new Event(event));
      await expect(pending).resolves.toBe(1);
    },
  );

  it("stays offline while hidden or still disconnected", () => {
    nav.onLine = false;
    win.dispatchEvent(new Event("offline"));
    win.dispatchEvent(new Event("focus"));
    expect(onlineManager.isOnline()).toBe(false);

    nav.onLine = true;
    doc.hidden = true;
    doc.dispatchEvent(new Event("visibilitychange"));
    expect(onlineManager.isOnline()).toBe(false);
  });

  it("stops listening on unmount and recovers when remounted online", () => {
    nav.onLine = false;
    win.dispatchEvent(new Event("offline"));
    client.unmount();

    nav.onLine = true;
    win.dispatchEvent(new Event("online"));
    win.dispatchEvent(new Event("focus"));
    win.dispatchEvent(new Event("pageshow"));
    doc.dispatchEvent(new Event("visibilitychange"));
    expect(onlineManager.isOnline()).toBe(false);

    client.mount();
    expect(onlineManager.isOnline()).toBe(true);
  });
});
