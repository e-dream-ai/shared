import useApiQuery from "../../shared/useApiQuery.js";
export const DEFAULT_PLAYLIST_QUERY_KEY = "getDefaultPlaylist";
export const useDefaultPlaylist = () => {
    return useApiQuery([DEFAULT_PLAYLIST_QUERY_KEY], `/v1/playlist/default`);
};
