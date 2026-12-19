import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ContentType, getRequestHeaders } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
import { playlistKeys } from "../playlist.keys.js";
export const CREATE_PLAYLIST_MUTATION_KEY = "createPlaylist";
export const createPlaylistRequest = (params) => axiosClient
    .post(`/v1/playlist`, params, {
    headers: getRequestHeaders({
        contentType: ContentType.none,
    }),
})
    .then((res) => res.data);
export const useCreatePlaylist = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createPlaylistRequest,
        mutationKey: [CREATE_PLAYLIST_MUTATION_KEY],
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: playlistKeys.lists() });
        },
    });
};
