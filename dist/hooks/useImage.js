import { useMemo } from "react";
import { generateCloudflareImageURL } from "../utils/image-handler.js";
export const useImage = (url, resizeOptions) => {
    return useMemo(() => {
        return url ? generateCloudflareImageURL(url, resizeOptions) : undefined;
    }, [url, resizeOptions]);
};
