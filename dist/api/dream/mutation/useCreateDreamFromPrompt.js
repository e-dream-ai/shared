import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosClient } from "../../../client/axios.client.js";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { MY_DREAMS_QUERY_KEY } from "../dream.keys.js";
const createDreamFromPrompt = async (params) => {
    const { data } = await axiosClient.post("/v1/dream", params, {
        headers: JSON_HEADERS,
    });
    return data;
};
export const useCreateDreamFromPrompt = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createDreamFromPrompt,
        mutationKey: ["createDreamFromPrompt"],
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: [MY_DREAMS_QUERY_KEY] });
        },
    });
};
