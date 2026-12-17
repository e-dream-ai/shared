export const STUDIO_TABS = ["images", "actions", "generate"];
export const isStudioTab = (value) => typeof value === "string" &&
    STUDIO_TABS.includes(value);
export const STUDIO_IMAGE_MODELS = [
    "qwen-image",
    "z-image-turbo",
    "flux-schnell",
    "krea-2-turbo",
    "krea-2-turbo-style",
    "krea-2-large",
];
export const isStudioImageModel = (model) => STUDIO_IMAGE_MODELS.some((supported) => supported === model);
export const createComboKey = (imageUuid, actionPrompt) => {
    const hash = Math.abs(Array.from(actionPrompt).reduce((h, c) => ((h << 5) - h + c.charCodeAt(0)) | 0, 0))
        .toString(16)
        .padStart(8, "0")
        .slice(-8);
    return `${imageUuid}:${hash}`;
};
