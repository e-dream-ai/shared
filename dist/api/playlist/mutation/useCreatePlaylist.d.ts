import type { CreatePlaylistRequestValues } from "../../../schemas/create-playlist.schema.js";
import type { ApiResponse } from "../../../types/api.types.js";
import type { Playlist } from "../../../types/playlist.types.js";
export declare const CREATE_PLAYLIST_MUTATION_KEY = "createPlaylist";
type CreatePlaylistResponse = ApiResponse<{
    playlist: Playlist;
}>;
export declare const createPlaylistRequest: (params: CreatePlaylistRequestValues) => Promise<CreatePlaylistResponse>;
export declare const useCreatePlaylist: () => import("@tanstack/react-query").UseMutationResult<CreatePlaylistResponse, Error, CreatePlaylistRequestValues, unknown>;
export {};
