import type React from "react";
import type { ResizeOptions } from "../../types/image.types.js";
interface PresignedImageProps extends React.ComponentProps<"img"> {
    dreamUuid: string;
    mediaType?: "thumbnail" | "video";
    resizeOptions?: ResizeOptions;
}
export declare const PresignedImage: ({ dreamUuid, mediaType, resizeOptions, ...imgProps }: PresignedImageProps) => React.JSX.Element | null;
export {};
