import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosClient } from "../../../client/axios.client.js";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import {} from "../query/useRecentItems.js";
import { PROMPT_HISTORY_QUERY_KEY } from "../query/usePromptHistory.js";
import { recentItemKeys } from "../user.keys.js";
export const TOUCH_RECENT_ITEM_MUTATION_KEY = "touchRecentItem";
const touchRecentItem = ({ type, dreamUuid }) => axiosClient
    .put(`/v1/user/me/recent-items/${type}/${dreamUuid}`, undefined, { headers: JSON_HEADERS })
    .then((res) => res.data);
export const useTouchRecentItem = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: touchRecentItem,
        mutationKey: [TOUCH_RECENT_ITEM_MUTATION_KEY],
        onMutate: async ({ type, dreamUuid }) => {
            const queryKey = recentItemKeys.byType(type);
            await queryClient.cancelQueries({ queryKey });
            const previous = queryClient.getQueryData(queryKey);
            queryClient.setQueryData(queryKey, (current) => ({
                ...current,
                data: {
                    items: [
                        { dreamUuid, lastUsedAt: new Date().toISOString() },
                        ...(current?.data?.items ?? []).filter((item) => item.dreamUuid !== dreamUuid),
                    ],
                },
            }));
            return { previous };
        },
        onError: (_error, { type }, context) => {
            if (context?.previous) {
                queryClient.setQueryData(recentItemKeys.byType(type), context.previous);
            }
        },
        onSettled: (_data, _error, { type }) => {
            void queryClient.invalidateQueries({
                queryKey: recentItemKeys.byType(type),
            });
            if (type === "prompt") {
                void queryClient.invalidateQueries({
                    queryKey: [PROMPT_HISTORY_QUERY_KEY],
                });
            }
        },
    });
};
