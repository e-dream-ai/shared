export function clampLightboxIndex(index, count) {
    if (count <= 0)
        return null;
    if (index < 0)
        return 0;
    if (index > count - 1)
        return count - 1;
    return index;
}
/**
 * Step the current index by `delta`, clamped to the valid range.
 * Returns null when the lightbox is closed (`current === null`) or empty.
 */
export function stepLightboxIndex(current, delta, count) {
    if (current === null)
        return null;
    return clampLightboxIndex(current + delta, count);
}
/** Whether a step of `delta` from `current` would actually move. */
export function canStep(current, delta, count) {
    if (current === null)
        return false;
    const next = stepLightboxIndex(current, delta, count);
    return next !== null && next !== current;
}
