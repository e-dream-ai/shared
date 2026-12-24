import useAuth from "../../../hooks/useAuth.js";
import { nextPageByCount, usePagedInfiniteQuery, } from "../../shared/pagination.js";
import { fetchPlaylistPage } from "./playlist-pages.js";
import { playlistKeys } from "../playlist.keys.js";
export const usePlaylistKeyframes = ({ uuid, search = "", order = "asc", }) => {
    const { user } = useAuth();
    return usePagedInfiniteQuery({
        queryKey: playlistKeys.keyframes(uuid, { search, order }),
        queryFn: ({ pageParam, signal }) => fetchPlaylistPage({
            segment: "keyframes",
            fallbackMessage: "Could not load playlist keyframes",
            uuid: uuid,
            page: pageParam,
            search,
            order,
            signal,
        }),
        enabled: Boolean(user) && Boolean(uuid),
        getNextPageParam: nextPageByCount((page) => page.data?.keyframes?.length ?? 0, (page) => page.data?.totalCount ?? 0, { stopOnEmptyPage: true }),
    });
};
