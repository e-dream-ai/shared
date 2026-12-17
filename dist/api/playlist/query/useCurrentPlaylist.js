import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
export const CURRENT_PLAYLIST_QUERY_KEY = "getCurrentPlaylist";
const getCurrentPlaylist = () => axiosClient
    .get(`/v2/auth/playlist/current`, {
    headers: JSON_HEADERS,
})
    .then((res) => res.data);
export const useCurrentPlaylist = () => {
    const { data, refetch, isPending, isRefetching } = useQuery({
        queryKey: [CURRENT_PLAYLIST_QUERY_KEY],
        queryFn: getCurrentPlaylist,
        enabled: false,
    });
    const refreshCurrentPlaylist = useCallback(async () => (await refetch()).data?.data?.playlist, [refetch]);
    return {
        currentPlaylist: data?.data?.playlist,
        isLoadingCurrentPlaylist: isPending || isRefetching,
        refreshCurrentPlaylist,
    };
};
