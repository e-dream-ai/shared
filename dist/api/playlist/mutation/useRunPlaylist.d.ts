import type { ApiResponse } from "../../../types/api.types.js";
import type { RunPlaylistResult } from "../../../types/playlist.types.js";
export declare const RUN_PLAYLIST_MUTATION_KEY = "runPlaylist";
type RunPlaylistResponse = ApiResponse<{
    result: RunPlaylistResult;
}>;
export declare const runPlaylistRequest: (uuid: string) => Promise<RunPlaylistResponse>;
export declare const useRunPlaylist: () => import("@tanstack/react-query").UseMutationResult<RunPlaylistResponse, Error, string, unknown>;
export {};
