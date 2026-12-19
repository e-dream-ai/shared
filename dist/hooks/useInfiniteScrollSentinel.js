import { useCallback, useEffect, useRef, useState } from "react";
export function useInfiniteScrollSentinel({ hasNextPage, isFetchingNextPage, fetchNextPage, rootMargin = "150px", }) {
    const rootRef = useRef(null);
    const [sentinel, setSentinel] = useState(null);
    const sentinelRef = useCallback((node) => setSentinel(node), []);
    const paging = useRef({ hasNextPage, isFetchingNextPage, fetchNextPage });
    useEffect(() => {
        paging.current = { hasNextPage, isFetchingNextPage, fetchNextPage };
    });
    const observerRef = useRef(null);
    useEffect(() => {
        if (!sentinel)
            return;
        const observer = new IntersectionObserver((entries) => {
            if (!entries.some((e) => e.isIntersecting))
                return;
            const { hasNextPage, isFetchingNextPage, fetchNextPage } = paging.current;
            if (hasNextPage && !isFetchingNextPage)
                fetchNextPage();
        }, { root: rootRef.current, rootMargin });
        observer.observe(sentinel);
        observerRef.current = observer;
        return () => {
            observer.disconnect();
            observerRef.current = null;
        };
    }, [sentinel, rootMargin]);
    const wasFetching = useRef(isFetchingNextPage);
    useEffect(() => {
        const settled = wasFetching.current && !isFetchingNextPage;
        wasFetching.current = isFetchingNextPage;
        if (!settled || !sentinel)
            return;
        observerRef.current?.unobserve(sentinel);
        observerRef.current?.observe(sentinel);
    }, [isFetchingNextPage, sentinel]);
    return { rootRef, sentinelRef };
}
