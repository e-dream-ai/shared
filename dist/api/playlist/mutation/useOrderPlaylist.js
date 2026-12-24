import { useMutation } from "@tanstack/react-query";
import queryClient from "../../query-client.js";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
import { playlistKeys } from "../playlist.keys.js";
export const ORDER_PLAYLIST_MUTATION_KEY = "orderPlaylist";
const updateItemsOrderInCache = (oldData, orderedItems) => {
    if (!oldData)
        return oldData;
    const idToOrder = new Map(orderedItems.map((o) => [o.id, o.order]));
    return {
        ...oldData,
        pages: oldData.pages.map((page) => {
            if (!page.data)
                return page;
            return {
                ...page,
                data: {
                    ...page.data,
                    items: page.data.items.map((item) => {
                        const newOrder = idToOrder.get(item.id);
                        return newOrder !== undefined ? { ...item, order: newOrder } : item;
                    }),
                },
            };
        }),
    };
};
const orderPlaylist = () => {
    return async (data) => {
        const { uuid, values } = data;
        return axiosClient
            .put(`/v1/playlist/${uuid}/order`, values, {
            headers: JSON_HEADERS,
        })
            .then((res) => {
            if (!res.data.success) {
                throw new Error(res.data.message || "Could not reorder playlist items");
            }
            return res.data;
        });
    };
};
export const useOrderPlaylist = (uuid, mode = "optimistic") => {
    return useMutation({
        mutationFn: orderPlaylist(),
        mutationKey: [ORDER_PLAYLIST_MUTATION_KEY, uuid],
        onMutate: async (variables) => {
            const actualMode = variables.mode ?? mode;
            if (actualMode !== "optimistic")
                return {};
            const queryKey = playlistKeys.items(variables.uuid);
            await queryClient.cancelQueries({ queryKey });
            const itemsSnapshot = queryClient.getQueryData(queryKey);
            queryClient.setQueryData(queryKey, (oldData) => updateItemsOrderInCache(oldData, variables.values.order));
            return { itemsSnapshot };
        },
        onError: (_, variables, context) => {
            if (context?.itemsSnapshot) {
                queryClient.setQueryData(playlistKeys.items(variables.uuid), context.itemsSnapshot);
            }
        },
        onSettled: (_data, _error, variables) => Promise.all([
            queryClient.invalidateQueries({
                queryKey: playlistKeys.items(variables.uuid),
            }),
            queryClient.invalidateQueries({
                queryKey: playlistKeys.detail(variables.uuid),
            }),
        ]),
    });
};
