import { useQuery, useQueryClient } from "@tanstack/react-query";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
export const DREAM_PREVIEW_FRAME_QUERY_KEY = "getDreamPreviewFrame";
/** How often a running render's latest frame is fetched. */
export const PREVIEW_FRAME_POLL_MS = 15_000;
const fetchPreviewFrame = async (uuid, signal) => {
    const { data } = await axiosClient.get(`/v1/dream/${uuid}/preview`, {
        headers: JSON_HEADERS,
        signal,
    });
    const frame = data?.data?.preview_frame;
    if (!frame)
        return null;
    return frame.startsWith("data:image")
        ? frame
        : `data:image/jpeg;base64,${frame}`;
};
/**
 * The latest frame of a render in progress — the same frame the dream page's
 * Preview button fetches — refreshed every PREVIEW_FRAME_POLL_MS while
 * `enabled`. Keeps showing the last frame it got when a poll comes back empty
 * (before the first frame lands, or after the job's frame expires).
 */
export const useDreamPreviewFrame = (uuid, enabled) => {
    const queryClient = useQueryClient();
    const { data } = useQuery({
        queryKey: [DREAM_PREVIEW_FRAME_QUERY_KEY, uuid],
        queryFn: async ({ queryKey, signal }) => {
            const src = await fetchPreviewFrame(uuid, signal);
            const last = queryClient.getQueryData(queryKey);
            if (!src || src === last?.src)
                return last ?? null;
            return { src, changedAt: Date.now() };
        },
        enabled: Boolean(uuid) && enabled,
        refetchInterval: PREVIEW_FRAME_POLL_MS,
        refetchIntervalInBackground: false,
    });
    return data ?? null;
};
