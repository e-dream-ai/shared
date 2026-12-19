export const watchOnlineState = (setOnline) => {
    if (typeof window === "undefined" || !window.addEventListener)
        return;
    const online = () => setOnline(true);
    const offline = () => setOnline(false);
    const recover = () => {
        if (navigator.onLine)
            online();
    };
    const recoverWhenVisible = () => {
        if (!document.hidden)
            recover();
    };
    recover();
    window.addEventListener("online", online);
    window.addEventListener("offline", offline);
    window.addEventListener("focus", recover);
    window.addEventListener("pageshow", recover);
    document.addEventListener("visibilitychange", recoverWhenVisible);
    return () => {
        window.removeEventListener("online", online);
        window.removeEventListener("offline", offline);
        window.removeEventListener("focus", recover);
        window.removeEventListener("pageshow", recover);
        document.removeEventListener("visibilitychange", recoverWhenVisible);
    };
};
