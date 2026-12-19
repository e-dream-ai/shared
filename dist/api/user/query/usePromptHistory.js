import { axiosClient } from "../../../client/axios.client.js";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import useAuth from "../../../hooks/useAuth.js";
import { nextPageByCount, usePagedInfiniteQuery, } from "../../shared/pagination.js";
export const PROMPT_HISTORY_QUERY_KEY = "getPromptHistory";
const TAKE = 50;
const fetchPage = ({ search, algorithm, sort, distinct }, skip, signal) => axiosClient
    .get("/v1/user/me/prompt-history", {
    params: {
        take: TAKE,
        skip,
        sort,
        distinct,
        ...(search && { search }),
        ...(algorithm && { algorithm }),
    },
    headers: JSON_HEADERS,
    signal,
})
    .then((res) => res.data);
export const usePromptHistory = (filters) => {
    const { user } = useAuth();
    return usePagedInfiniteQuery({
        queryKey: [PROMPT_HISTORY_QUERY_KEY, filters],
        queryFn: ({ pageParam, signal }) => fetchPage(filters, pageParam * TAKE, signal),
        enabled: Boolean(user),
        staleTime: 30_000,
        getNextPageParam: nextPageByCount((page) => page.data?.dreams?.length ?? 0, (page) => page.data?.count ?? 0),
    });
};
