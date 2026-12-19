import type { UpdatePlaylistRequestValues } from "../../../schemas/update-playlist.schema.js";
import type { ApiResponse } from "../../../types/api.types.js";
import type { Playlist } from "../../../types/playlist.types.js";
export declare const UPDATE_PLAYLIST_MUTATION_KEY = "updatePlaylist";
type UpdatePlaylistResponse = ApiResponse<{
    playlist: Playlist;
}>;
export declare const useUpdatePlaylist: () => import("@tanstack/react-query").UseMutationResult<UpdatePlaylistResponse, Error, UpdatePlaylistRequestValues, unknown>;
export {};
