import type { Dream } from "../types/dream.types.js";
import type { DreamJobProgress, JobStage, JobStatus } from "../types/job-progress.types.js";
import type { StudioImage } from "../types/studio.types.js";
export interface DreamProgressSource {
    uuid: string;
    status: string;
    jobProgress?: DreamJobProgress;
    updated_at?: string;
}
export declare const isActiveProgress: (progress?: DreamJobProgress) => boolean;
export declare function progressFromDream(dream: DreamProgressSource): DreamJobProgress;
export declare function latestProgress(current: DreamJobProgress | undefined, next: DreamJobProgress): DreamJobProgress;
export type DreamJobStatus = StudioImage["status"];
/**
 * The backend's `stage` outranks the raw status. When the GPU finishes, the
 * status reads COMPLETED while the stage is still "ingesting": the video
 * service has yet to transcode it, so there is nothing to play. Treating that
 * as done turned cells gold before their clip existed.
 */
export declare const mapSocketStatus: (raw?: string, stage?: string) => DreamJobStatus | undefined;
export declare const isPendingStatus: (status: string | null | undefined) => status is "queue" | "processing";
export declare const isSettledStatus: (status: string | null | undefined) => status is "processed" | "failed";
export declare const shouldApplyStatus: (current: string | null | undefined, next: string | null | undefined) => boolean;
export declare const jobSnapshotFromDream: (dream: Dream) => {
    status: JobStatus | import("../types/dream.types.js").DreamStatusType;
    stage: JobStage | undefined;
    progress: number | null | undefined;
};
