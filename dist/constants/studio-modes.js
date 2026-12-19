/**
 * The studio apps, in the order the header toggle renders them.
 */
export const STUDIO_MODES = [
    "flow",
    "action",
    "enhance",
    "deforum",
    "morph",
];
/**
 * Display names for the studio modes. Render through this map rather than
 * printing the mode value, so the label and the literal can't drift.
 */
export const STUDIO_MODE_LABELS = {
    flow: "Flow",
    action: "Action",
    enhance: "Enhance",
    deforum: "Deforum",
    morph: "H3 AnimateDiff",
};
export const isStudioMode = (value) => STUDIO_MODES.includes(value);
export const STUDIO_MODE_DESCRIPTIONS = {
    flow: "Animate transitions between reference frames",
    action: "Generate images and turn them into clips",
    enhance: "Upscale every dream in a playlist",
    deforum: "Animate prompt keyframes with deforum",
    morph: "Morph a set of images into one looping video",
};
