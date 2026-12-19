import { useMutation, useQueryClient } from "@tanstack/react-query";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
import { invalidatePlaylistContents } from "../playlist.cache.js";
export const ADD_PLAYLIST_ITEM_MUTATION_KEY = "addPlaylistItem";
const addPlaylistItem = ({ playlistUUID, values }) => axiosClient
    .put(`/v1/playlist/${playlistUUID}/add-item`, values, { headers: JSON_HEADERS })
    .then((res) => res.data);
export const useAddPlaylistItem = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: addPlaylistItem,
        mutationKey: [ADD_PLAYLIST_ITEM_MUTATION_KEY],
        onSuccess: (response, { playlistUUID }) => {
            if (response.success) {
                void invalidatePlaylistContents(queryClient, playlistUUID);
            }
        },
    });
};
