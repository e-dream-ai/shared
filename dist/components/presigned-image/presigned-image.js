import { jsx as _jsx } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
import { axiosClient } from "../../client/axios.client.js";
import { useImage } from "../../hooks/useImage.js";
const fetchThumbnailUrl = (dreamUuid, mediaType) => axiosClient
    .get(`/v1/dream/${dreamUuid}/${mediaType}`)
    .then((res) => res.data.data?.url);
export const PresignedImage = ({ dreamUuid, mediaType = "thumbnail", resizeOptions, ...imgProps }) => {
    const { data: presignedUrl } = useQuery({
        queryKey: ["dream-thumbnail", dreamUuid, mediaType],
        queryFn: () => fetchThumbnailUrl(dreamUuid, mediaType),
        staleTime: Infinity,
    });
    const imageUrl = useImage(presignedUrl, resizeOptions);
    if (!imageUrl)
        return null;
    return _jsx("img", { src: imageUrl, ...imgProps });
};
