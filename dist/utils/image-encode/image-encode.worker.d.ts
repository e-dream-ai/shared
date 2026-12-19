import type { ImagePreset } from "../../types/image.types.js";
export type EncodeImageRequest = ImagePreset & {
    file: Blob;
};
export type EncodedImage = {
    blob: Blob;
    width: number;
    height: number;
};
declare const imageEncoder: {
    encode: (request: EncodeImageRequest) => Promise<EncodedImage | null>;
};
export type ImageEncoder = typeof imageEncoder;
export {};
