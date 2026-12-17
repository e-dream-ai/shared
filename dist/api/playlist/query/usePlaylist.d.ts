import type { Playlist } from "../../../types/playlist.types.js";
import type { ApiResponse } from "../../../types/api.types.js";
type PlaylistResponse = {
    playlist?: Playlist;
};
export declare const playlistQueryOptions: (uuid: string) => {
    queryKey: (string | undefined)[];
    queryFn: () => Promise<ApiResponse<PlaylistResponse>>;
};
/**
 * `enabled` defaults to true to preserve the behaviour of existing callers,
 * which always have a uuid by the time they render. Pass false to hold the
 * fetch — without it a missing uuid requests `/v1/playlist/`.
 */
export declare const usePlaylist: (uuid?: string, enabled?: boolean) => import("@tanstack/react-query").UseQueryResult<ApiResponse<PlaylistResponse>, import("axios").AxiosError<unknown, any, any>>;
export {};
