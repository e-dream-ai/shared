import { axiosClient } from "../../../client/axios.client.js";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { PAGINATION } from "../../../constants/pagination.constants.js";
export const fetchPlaylistPage = async ({ segment, fallbackMessage, uuid, page, search, order, signal, }) => {
    const res = await axiosClient.get(`/v1/playlist/${uuid}/${segment}`, {
        params: {
            take: PAGINATION.TAKE,
            skip: page * PAGINATION.TAKE,
            search: search || undefined,
            order,
        },
        signal,
        headers: JSON_HEADERS,
    });
    if (!res.data.success || !res.data.data) {
        throw new Error(res.data.message || fallbackMessage);
    }
    return res.data;
};
