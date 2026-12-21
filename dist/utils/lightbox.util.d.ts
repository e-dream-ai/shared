export declare function clampLightboxIndex(index: number, count: number): number | null;
/**
 * Step the current index by `delta`, clamped to the valid range.
 * Returns null when the lightbox is closed (`current === null`) or empty.
 */
export declare function stepLightboxIndex(current: number | null, delta: number, count: number): number | null;
/** Whether a step of `delta` from `current` would actually move. */
export declare function canStep(current: number | null, delta: number, count: number): boolean;
