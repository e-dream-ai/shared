import { expose } from "comlink";
import { WEBP_MIME_TYPE } from "../../constants/image.constants.js";
let webpEncoder;
let nativeWebpSupport;
let queue = Promise.resolve();
const loadWebpEncoder = () => (webpEncoder ??= import("@jsquash/webp/encode").then((module) => module.default));
const supportsNativeWebp = () => (nativeWebpSupport ??= new OffscreenCanvas(1, 1)
    .convertToBlob({ type: WEBP_MIME_TYPE })
    .then((blob) => blob.type === WEBP_MIME_TYPE)
    .catch(() => false));
const enqueue = (task) => {
    const run = queue.then(task);
    queue = run.catch(() => undefined);
    return run;
};
const fitInside = (width, height, maxDimension) => {
    const scale = Math.min(1, maxDimension / Math.max(width, height));
    return {
        width: Math.max(1, Math.round(width * scale)),
        height: Math.max(1, Math.round(height * scale)),
    };
};
const encodeWebp = async (canvas, context, quality) => {
    if (await supportsNativeWebp()) {
        return canvas.convertToBlob({
            type: WEBP_MIME_TYPE,
            quality: quality / 100,
        });
    }
    const encode = await loadWebpEncoder();
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    return new Blob([await encode(imageData, { quality })], {
        type: WEBP_MIME_TYPE,
    });
};
const encodeImage = async ({ file, maxDimension, quality, }) => {
    const bitmap = await createImageBitmap(file, {
        imageOrientation: "from-image",
    });
    try {
        const fitsPreset = Math.max(bitmap.width, bitmap.height) <= maxDimension;
        if (fitsPreset && file.type === WEBP_MIME_TYPE)
            return null;
        const { width, height } = fitInside(bitmap.width, bitmap.height, maxDimension);
        const canvas = new OffscreenCanvas(width, height);
        const context = canvas.getContext("2d");
        if (!context)
            throw new Error("2D canvas context unavailable");
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        context.drawImage(bitmap, 0, 0, width, height);
        return { blob: await encodeWebp(canvas, context, quality), width, height };
    }
    finally {
        bitmap.close();
    }
};
const imageEncoder = {
    encode: (request) => enqueue(() => encodeImage(request)),
};
expose(imageEncoder);
