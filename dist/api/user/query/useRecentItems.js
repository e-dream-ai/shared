import { useQuery } from "@tanstack/react-query";
import { axiosClient } from "../../../client/axios.client.js";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import useAuth from "../../../hooks/useAuth.js";
import { recentItemKeys } from "../user.keys.js";
const RECENT_ITEMS_TAKE = 200;
const fetchRecentItems = (type, signal) => axiosClient
    .get("/v1/user/me/recent-items", {
    params: { type, take: RECENT_ITEMS_TAKE },
    headers: JSON_HEADERS,
    signal,
})
    .then((res) => res.data);
const selectItems = (response) => response.data?.items ?? [];
export const useRecentItems = (type) => {
    const { user } = useAuth();
    return useQuery({
        queryKey: recentItemKeys.byType(type),
        queryFn: ({ signal }) => fetchRecentItems(type, signal),
        enabled: Boolean(user),
        select: selectItems,
        staleTime: 60_000,
    });
};
