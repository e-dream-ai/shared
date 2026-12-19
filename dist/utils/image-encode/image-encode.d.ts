import type { ImagePresetName } from "../../types/image.types.js";
export declare const encodeImageForUpload: <T extends Blob>(file: T, preset: ImagePresetName) => Promise<T | File>;
export declare const createImageFormData: (file: Blob | undefined, preset: ImagePresetName) => Promise<FormData>;
