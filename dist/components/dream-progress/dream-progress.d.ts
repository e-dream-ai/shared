import type { DreamJobProgress } from "../../types/job-progress.types.js";
import { type DreamProgressSource } from "../../utils/job-progress.util.js";
export declare function DreamProgress({ progress }: {
    progress?: DreamJobProgress;
}): import("react").JSX.Element | null;
export declare function DreamCardProgress({ dream }: {
    dream: DreamProgressSource;
}): import("react").JSX.Element;
export declare function DreamProgressOverlay({ dream, }: {
    dream: DreamProgressSource;
}): import("react").JSX.Element | null;
