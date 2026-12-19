import type { DreamJobProgress } from "./job-progress.types.js";
import type { User } from "./auth.types.js";
import type { Keyframe } from "./keyframe.types.js";
import type { PlaylistItem } from "./playlist.types.js";
import type { Report } from "./report.types.js";
export declare enum DreamStatusType {
    NONE = "none",
    QUEUE = "queue",
    PROCESSING = "processing",
    FAILED = "failed",
    PROCESSED = "processed"
}
export declare enum DreamFileType {
    DREAM = "dream",
    THUMBNAIL = "thumbnail",
    FILMSTRIP = "filmstrip"
}
export declare enum DreamMediaType {
    VIDEO = "video",
    IMAGE = "image"
}
export type DreamProcessingPhase = "QUEUED" | "RENDERING" | "INGESTING";
export type Dream = {
    id: number;
    uuid: string;
    name: string;
    activityLevel: number;
    featureRank: number;
    thumbnail: string;
    displayedOwner: User;
    user: User;
    video: string;
    original_video?: string;
    processedVideoSize?: number;
    processedVideoFrames?: number;
    processedVideoFPS?: number;
    processedMediaWidth?: number;
    processedMediaHeight?: number;
    render_duration?: number | null;
    status: DreamStatusType;
    jobProgress?: DreamJobProgress;
    mediaType?: DreamMediaType;
    nsfw?: boolean;
    hidden?: boolean;
    description?: string;
    error?: string;
    prompt?: string | Record<string, unknown> | null;
    sourceUrl?: string;
    ccbyLicense?: boolean;
    playlistItems?: PlaylistItem[];
    filmstrip?: Frame[];
    upvotes?: number;
    downvotes?: number;
    startKeyframe?: Keyframe;
    endKeyframe?: Keyframe;
    reports?: Report[];
    processed_at?: string;
    created_at: string;
    updated_at: string;
};
export type Frame = {
    frameNumber: number;
    url: string;
};
export type MultipartUpload = {
    urls?: Array<string>;
    dream: Dream;
    uploadId?: string;
};
export type RefreshMultipartUpload = {
    url?: string;
    dream: Dream;
    uploadId?: string;
};
export type MultipartUploadRequest = {
    presignedUrl: string;
    filePart: Blob;
    partNumber: number;
    totalParts: number;
};
