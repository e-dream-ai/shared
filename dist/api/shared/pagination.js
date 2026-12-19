import { useInfiniteQuery } from "@tanstack/react-query";
export const usePagedInfiniteQuery = (options) => useInfiniteQuery({ ...options, initialPageParam: 0 });
export const nextPageByCount = (countItems, countTotal, { stopOnEmptyPage = false } = {}) => (lastPage, allPages) => {
    if (stopOnEmptyPage && !countItems(lastPage))
        return undefined;
    const loaded = allPages.reduce((sum, page) => sum + countItems(page), 0);
    return loaded < countTotal(lastPage) ? allPages.length : undefined;
};
