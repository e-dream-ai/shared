import { type QueryClient } from "@tanstack/react-query";
import { type DreamProgressSource } from "../utils/job-progress.util.js";
import type { DreamJobProgress } from "../types/job-progress.types.js";
export declare const DREAM_PROGRESS_QUERY_KEY = "dreamProgress";
export declare const getDreamProgressQueryKey: (uuid?: string) => readonly ["dreamProgress", string | undefined];
export declare function applyProgress(queryClient: QueryClient, incoming: DreamJobProgress): DreamJobProgress | undefined;
export declare function useDreamProgress(dream?: DreamProgressSource, { poll }?: {
    poll?: boolean;
}): DreamJobProgress | undefined;
