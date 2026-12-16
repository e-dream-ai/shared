/**
 * React Query keeps its own online flag and, by default, changes it only on
 * the window's `online` and `offline` events, and only while a QueryClient is
 * mounted. `OfflineHandler` unmounts the whole app on `offline`, so React Query
 * records offline, stops listening, and misses the `online` event that brings
 * the app back. The flag then stays false and every query, retry and refetch
 * waits for good, with no request sent: the app sits on its loading screen
 * after a sleep that dropped the network (frontend#837).
 *
 * So read `navigator.onLine` as soon as listening starts, and again whenever
 * the page regains focus or comes back into view. `setOnline` only notifies
 * when the value changes.
 */
export const watchOnlineState = (
  setOnline: (online: boolean) => void,
): (() => void) | undefined => {
  if (typeof window === "undefined" || !window.addEventListener) return;

  const sync = () => setOnline(navigator.onLine);
  const syncWhenVisible = () => {
    if (!document.hidden) sync();
  };

  sync();
  window.addEventListener("online", sync);
  window.addEventListener("offline", sync);
  window.addEventListener("focus", sync);
  window.addEventListener("pageshow", sync);
  document.addEventListener("visibilitychange", syncWhenVisible);

  return () => {
    window.removeEventListener("online", sync);
    window.removeEventListener("offline", sync);
    window.removeEventListener("focus", sync);
    window.removeEventListener("pageshow", sync);
    document.removeEventListener("visibilitychange", syncWhenVisible);
  };
};
