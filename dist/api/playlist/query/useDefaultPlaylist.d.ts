import type { Dream } from "../../../types/dream.types.js";
export declare const DEFAULT_PLAYLIST_QUERY_KEY = "getDefaultPlaylist";
type DefaultPlaylistResponse = {
    dreams: Dream[];
};
export declare const useDefaultPlaylist: () => import("@tanstack/react-query").UseQueryResult<import("../../../types/api.types.js").ApiResponse<DefaultPlaylistResponse>, import("axios").AxiosError<unknown, any, any>>;
export {};
