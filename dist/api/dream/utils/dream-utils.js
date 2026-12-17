import queryClient from "../../query-client.js";
import { CURRENT_DREAM_QUERY_KEY } from "../query/useCurrentDream.js";
export const setCurrentUserDreamOptimistically = (newDream) => {
    queryClient.setQueryData([CURRENT_DREAM_QUERY_KEY], (old) => ({
        ...old,
        data: { dream: newDream },
    }));
};
