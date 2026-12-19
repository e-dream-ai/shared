import type { DeletePlaylistItemFormValues } from "../../../schemas/delete-playlist-item.schema.js";
import type { ApiResponse } from "../../../types/api.types.js";
export declare const DELETE_PLAYLIST_ITEM_MUTATION_KEY = "deletePlaylistItem";
type DeletePlaylistItemResponse = ApiResponse<unknown>;
export declare const useDeletePlaylistItem: () => import("@tanstack/react-query").UseMutationResult<DeletePlaylistItemResponse, Error, DeletePlaylistItemFormValues, unknown>;
export {};
