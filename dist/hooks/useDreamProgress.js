import { useQuery, useQueryClient, } from "@tanstack/react-query";
import { dreamQuery, selectDream } from "../api/dream/query/useDream.js";
import useSocket from "./useSocket.js";
import { useDreamRooms } from "./useDreamRooms.js";
import { isActiveProgress, latestProgress, progressFromDream, } from "../utils/job-progress.util.js";
export const DREAM_PROGRESS_QUERY_KEY = "dreamProgress";
const DREAM_STALE_TIME_MS = 1000;
const PROGRESS_STALE_TIME_MS = 5000;
const CONNECTED_POLL_INTERVAL_MS = 30_000;
const DISCONNECTED_POLL_INTERVAL_MS = 5000;
export const getDreamProgressQueryKey = (uuid) => [DREAM_PROGRESS_QUERY_KEY, uuid];
export function applyProgress(queryClient, incoming) {
    if (!incoming?.dream_uuid || !incoming.stage)
        return;
    const queryKey = getDreamProgressQueryKey(incoming.dream_uuid);
    const current = queryClient.getQueryData(queryKey);
    const merged = latestProgress(current, incoming);
    if (merged !== current)
        queryClient.setQueryData(queryKey, merged);
    return merged;
}
async function fetchDreamProgress(queryClient, uuid) {
    if (!uuid)
        throw new Error("Dream UUID is required");
    const response = await queryClient.fetchQuery({
        ...dreamQuery(uuid),
        staleTime: DREAM_STALE_TIME_MS,
    });
    const dream = selectDream(response);
    if (!dream)
        throw new Error("Dream not found");
    const fetched = progressFromDream(dream);
    return applyProgress(queryClient, fetched) ?? fetched;
}
export function useDreamProgress(dream, { poll = false } = {}) {
    const queryClient = useQueryClient();
    const { isConnected } = useSocket();
    const uuid = dream?.uuid;
    const derived = dream ? progressFromDream(dream) : undefined;
    const pending = isActiveProgress(derived);
    useDreamRooms(pending && uuid ? [uuid] : []);
    const { data: live } = useQuery({
        queryKey: getDreamProgressQueryKey(uuid),
        queryFn: () => fetchDreamProgress(queryClient, uuid),
        enabled: Boolean(uuid) && pending && poll,
        staleTime: PROGRESS_STALE_TIME_MS,
        refetchOnWindowFocus: poll,
        refetchOnReconnect: poll,
        refetchInterval: poll && pending
            ? isConnected
                ? CONNECTED_POLL_INTERVAL_MS
                : DISCONNECTED_POLL_INTERVAL_MS
            : false,
    });
    if (!derived)
        return undefined;
    return live ? latestProgress(live, derived) : derived;
}
