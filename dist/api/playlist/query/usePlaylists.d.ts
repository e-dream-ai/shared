import type { ApiResponse } from "../../../types/api.types.js";
import type { Playlist } from "../../../types/playlist.types.js";
type PlaylistsResponse = ApiResponse<{
    playlists: Playlist[];
    count: number;
}>;
type PlaylistHookScope = "user-only" | "all-on-search";
type HookParams = {
    page?: number;
    search?: string;
    scope?: PlaylistHookScope;
};
export declare const usePlaylists: ({ page, search, scope, }: HookParams) => import("@tanstack/react-query").UseQueryResult<PlaylistsResponse, Error>;
export {};
