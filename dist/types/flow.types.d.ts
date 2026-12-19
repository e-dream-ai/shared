import type { EditorId } from "./editor-project.types.js";
import type { VideoModel, LoRAConfig } from "./studio.types.js";
export type StudioMode = EditorId;
export interface FlowReferenceFrame {
    id: string;
    keyframeUuid?: string;
    dreamUuid?: string;
    imageUrl: string;
    name: string;
    isLoopFrame?: boolean;
    naturalWidth?: number;
    naturalHeight?: number;
    uploadStatus?: "uploading" | "failed";
    uploadProgress?: number;
}
export type TransitionStatus = "idle" | "queue" | "processing" | "processed" | "failed";
/**
 * Everything one transition renders with.
 *
 * Complete by construction: every field is required and nothing resolves at
 * read time, so what the panel shows is what gets sent to the model. This
 * replaced a chain of `transitionOverride ?? global ?? preset`, where
 * `undefined` meant "inherit" and a transition's real settings existed only
 * after resolution — which is what let editing a global quietly restale a
 * batch of finished renders.
 *
 * Both LoRA sets are stored. They used to be split: the high-noise set was the
 * stored value and the low-noise set was recovered by matching it back to the
 * preset it came from, so a LoRA's other half existed only as a lookup.
 */
export interface TransitionSettings {
    prompt: string;
    negativePrompt: string;
    duration: number;
    model: VideoModel;
    steps: number;
    guidance: number;
    seed: number;
    highNoiseLoras: LoRAConfig[];
    lowNoiseLoras: LoRAConfig[];
}
/** One completed (or in-flight) generation for a transition position. */
export interface TransitionHistoryEntry {
    dreamUuid: string;
    createdAt: number;
    completed?: boolean;
    settings: TransitionSettings;
}
export interface FlowTransition {
    fromFrameId: string;
    toFrameId: string;
    settings: TransitionSettings;
    dreamUuid?: string;
    status: TransitionStatus;
    progress?: number;
    history?: TransitionHistoryEntry[];
}
