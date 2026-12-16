import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { watchOnlineState } from "./online-state";

describe("watchOnlineState", () => {
  let win: EventTarget;
  let doc: EventTarget & { hidden: boolean };
  let nav: { onLine: boolean };

  beforeEach(() => {
    win = new EventTarget();
    doc = Object.assign(new EventTarget(), { hidden: false });
    nav = { onLine: true };
    vi.stubGlobal("window", win);
    vi.stubGlobal("document", doc);
    vi.stubGlobal("navigator", nav);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("follows the online and offline events", () => {
    const setOnline = vi.fn();
    watchOnlineState(setOnline);

    nav.onLine = false;
    win.dispatchEvent(new Event("offline"));
    nav.onLine = true;
    win.dispatchEvent(new Event("online"));

    expect(setOnline.mock.calls).toEqual([[false], [true]]);
  });

  it("recovers when the online event was missed, on focus or coming into view", () => {
    const setOnline = vi.fn();
    watchOnlineState(setOnline);

    nav.onLine = false;
    win.dispatchEvent(new Event("offline"));
    nav.onLine = true; // woke from sleep, but no online event
    win.dispatchEvent(new Event("focus"));
    expect(setOnline).toHaveBeenLastCalledWith(true);

    setOnline.mockClear();
    doc.dispatchEvent(new Event("visibilitychange"));
    expect(setOnline).toHaveBeenLastCalledWith(true);
  });

  it("ignores the page being hidden", () => {
    const setOnline = vi.fn();
    watchOnlineState(setOnline);

    doc.hidden = true;
    doc.dispatchEvent(new Event("visibilitychange"));

    expect(setOnline).not.toHaveBeenCalled();
  });

  it("stops listening after cleanup", () => {
    const setOnline = vi.fn();
    const cleanup = watchOnlineState(setOnline);
    cleanup?.();

    win.dispatchEvent(new Event("offline"));
    win.dispatchEvent(new Event("focus"));
    doc.dispatchEvent(new Event("visibilitychange"));

    expect(setOnline).not.toHaveBeenCalled();
  });
});
