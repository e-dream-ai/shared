export declare const DREAM_PREVIEW_FRAME_QUERY_KEY = "getDreamPreviewFrame";
/** How often a running render's latest frame is fetched. */
export declare const PREVIEW_FRAME_POLL_MS = 15000;
export interface PreviewFrame {
    src: string;
    changedAt: number;
}
/**
 * The latest frame of a render in progress — the same frame the dream page's
 * Preview button fetches — refreshed every PREVIEW_FRAME_POLL_MS while
 * `enabled`. Keeps showing the last frame it got when a poll comes back empty
 * (before the first frame lands, or after the job's frame expires).
 */
export declare const useDreamPreviewFrame: (uuid: string | undefined, enabled: boolean) => PreviewFrame | null;
