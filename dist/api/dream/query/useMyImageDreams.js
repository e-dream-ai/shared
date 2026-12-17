import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import useAuth from "../../../hooks/useAuth.js";
import { DreamMediaType } from "../../../types/dream.types.js";
import { axiosClient } from "../../../client/axios.client.js";
import { nextPageByCount, usePagedInfiniteQuery, } from "../../shared/pagination.js";
export const MY_IMAGE_DREAMS_QUERY_KEY = "getMyImageDreams";
const TAKE = 50;
const fetchPage = (skip, search) => axiosClient
    .get("/v1/dream/my-dreams", {
    params: {
        take: TAKE,
        skip,
        mediaType: DreamMediaType.IMAGE,
        ...(search && { search }),
    },
    headers: JSON_HEADERS,
})
    .then((res) => res.data);
export const useMyImageDreams = (search) => {
    const { user } = useAuth();
    return usePagedInfiniteQuery({
        queryKey: [MY_IMAGE_DREAMS_QUERY_KEY, search],
        queryFn: ({ pageParam }) => fetchPage(pageParam * TAKE, search),
        enabled: Boolean(user),
        staleTime: 30_000,
        getNextPageParam: nextPageByCount((page) => page.data?.dreams?.length ?? 0, (page) => page.data?.count ?? 0),
    });
};
