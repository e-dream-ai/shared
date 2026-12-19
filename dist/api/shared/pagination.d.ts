import type { DefaultError, InfiniteData, QueryKey, UseInfiniteQueryOptions, UseInfiniteQueryResult } from "@tanstack/react-query";
type PageCounter<TPage> = (page: TPage) => number;
type PagedInfiniteQueryOptions<TPage, TError, TData> = Omit<UseInfiniteQueryOptions<TPage, TError, TData, QueryKey, number>, "initialPageParam">;
export declare const usePagedInfiniteQuery: <TPage, TError = DefaultError, TData = InfiniteData<TPage, number>>(options: PagedInfiniteQueryOptions<TPage, TError, TData>) => UseInfiniteQueryResult<TData, TError>;
export declare const nextPageByCount: <TPage>(countItems: PageCounter<TPage>, countTotal: PageCounter<TPage>, { stopOnEmptyPage }?: {
    stopOnEmptyPage?: boolean | undefined;
}) => (lastPage: TPage, allPages: TPage[]) => number | undefined;
export {};
