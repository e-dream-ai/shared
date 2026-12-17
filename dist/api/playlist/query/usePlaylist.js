import useAuth from "../../../hooks/useAuth.js";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import useApiQuery from "../../shared/useApiQuery.js";
import { axiosClient } from "../../../client/axios.client.js";
import { playlistKeys } from "../playlist.keys.js";
export const playlistQueryOptions = (uuid) => ({
    queryKey: playlistKeys.detail(uuid),
    queryFn: () => axiosClient
        .get(`/v1/playlist/${uuid}`, {
        headers: JSON_HEADERS,
    })
        .then((res) => res.data),
});
/**
 * `enabled` defaults to true to preserve the behaviour of existing callers,
 * which always have a uuid by the time they render. Pass false to hold the
 * fetch — without it a missing uuid requests `/v1/playlist/`.
 */
export const usePlaylist = (uuid, enabled = true) => {
    const { user } = useAuth();
    return useApiQuery(playlistKeys.detail(uuid), `/v1/playlist/${uuid ?? ""}`, {
        enabled: enabled && Boolean(uuid) && Boolean(user),
        refetchInterval: (query) => query.state.data?.data?.playlist?.progress?.remaining ? 5000 : false,
        refetchOnWindowFocus: true,
    });
};
