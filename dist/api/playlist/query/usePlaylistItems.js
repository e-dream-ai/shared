import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
import useAuth from "../../../hooks/useAuth.js";
import { nextPageByCount, usePagedInfiniteQuery, } from "../../shared/pagination.js";
import { fetchPlaylistPage } from "./playlist-pages.js";
import { playlistKeys } from "../playlist.keys.js";
export const fetchAllPlaylistItems = async (uuid) => {
    const res = await axiosClient.get(`/v1/playlist/${uuid}/playback-items`, { headers: JSON_HEADERS });
    return res.data?.data?.items ?? [];
};
export const usePlaylistItems = ({ uuid, search = "", order = "asc", }) => {
    const { user } = useAuth();
    return usePagedInfiniteQuery({
        queryKey: playlistKeys.items(uuid, { search, order }),
        queryFn: ({ pageParam, signal }) => fetchPlaylistPage({
            segment: "items",
            fallbackMessage: "Could not load playlist items",
            uuid: uuid,
            page: pageParam,
            search,
            order,
            signal,
        }),
        enabled: Boolean(user) && Boolean(uuid),
        getNextPageParam: nextPageByCount((page) => page.data?.items?.length ?? 0, (page) => page.data?.totalCount ?? 0, { stopOnEmptyPage: true }),
    });
};
