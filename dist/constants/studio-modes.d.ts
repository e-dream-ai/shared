import type { StudioMode } from "../types/flow.types.js";
/**
 * The studio apps, in the order the header toggle renders them.
 */
export declare const STUDIO_MODES: readonly StudioMode[];
/**
 * Display names for the studio modes. Render through this map rather than
 * printing the mode value, so the label and the literal can't drift.
 */
export declare const STUDIO_MODE_LABELS: Record<StudioMode, string>;
export declare const isStudioMode: (value?: string) => value is StudioMode;
export declare const STUDIO_MODE_DESCRIPTIONS: Record<StudioMode, string>;
