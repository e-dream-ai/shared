import type { AddPlaylistItemFormValues } from "../../../schemas/add-playlist-item.schema.js";
import type { ApiResponse } from "../../../types/api.types.js";
import type { Playlist } from "../../../types/playlist.types.js";
export declare const ADD_PLAYLIST_ITEM_MUTATION_KEY = "addPlaylistItem";
type AddPlaylistItemResponse = ApiResponse<{
    playlist: Playlist;
}>;
export declare const useAddPlaylistItem: () => import("@tanstack/react-query").UseMutationResult<AddPlaylistItemResponse, Error, AddPlaylistItemFormValues, unknown>;
export {};
