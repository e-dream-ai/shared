import { onlineManager, QueryClient } from "@tanstack/react-query";
import axios from "axios";
import { watchOnlineState } from "./online-state.js";
onlineManager.setEventListener(watchOnlineState);
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            /**
             * Disables refetch on focus
             * This refetch affects authentication after socket reconnection and is not needed
             */
            refetchOnWindowFocus: false,
            refetchOnReconnect: false,
            retry: (failureCount, error) => !(axios.isAxiosError(error) && error.response?.status === 401) &&
                failureCount < 3,
        },
    },
});
export default queryClient;
