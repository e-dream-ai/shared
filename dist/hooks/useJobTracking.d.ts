import type { DreamJobStatus } from "../utils/job-progress.util.js";
export type JobUpdate = {
    status?: DreamJobStatus;
    previousStatus: string;
    progress?: number;
    stage?: string;
    previewFrame?: string;
};
export type JobReconcileOptions = {
    intervalMs: number;
    disconnectedIntervalMs?: number;
    staleTime?: number;
    refetchOnWindowFocus?: boolean;
};
type JobTrackingOptions = {
    pendingUuids: readonly string[];
    getStatus: (uuid: string) => string | undefined;
    onUpdate: (uuid: string, update: JobUpdate) => void;
    reconcile: JobReconcileOptions;
    toastFailures?: boolean;
};
export declare const useJobTracking: ({ pendingUuids, getStatus, onUpdate, reconcile, toastFailures, }: JobTrackingOptions) => void;
export {};
