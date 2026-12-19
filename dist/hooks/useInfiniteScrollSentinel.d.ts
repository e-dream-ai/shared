interface Options {
    hasNextPage: boolean | undefined;
    isFetchingNextPage: boolean;
    fetchNextPage: () => void;
    rootMargin?: string;
}
export declare function useInfiniteScrollSentinel<TRoot extends HTMLElement = HTMLDivElement>({ hasNextPage, isFetchingNextPage, fetchNextPage, rootMargin, }: Options): {
    rootRef: import("react").RefObject<TRoot | null>;
    sentinelRef: (node: HTMLElement | null) => void;
};
export {};
