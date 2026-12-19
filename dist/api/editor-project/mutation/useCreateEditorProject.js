import { useMutation, useQueryClient } from "@tanstack/react-query";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
import { editorProjectKeys } from "../editor-project.keys.js";
export const CREATE_EDITOR_PROJECT_MUTATION_KEY = "createEditorProject";
const createEditorProject = (payload) => axiosClient
    .post("/v2/editor-projects", payload, {
    headers: JSON_HEADERS,
})
    .then((res) => res.data);
export const useCreateEditorProject = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createEditorProject,
        mutationKey: [CREATE_EDITOR_PROJECT_MUTATION_KEY],
        onSuccess: (response) => {
            const project = response.data?.project;
            if (project) {
                queryClient.setQueryData(editorProjectKeys.detail(project.uuid), response);
            }
            void queryClient.invalidateQueries({
                queryKey: editorProjectKeys.lists(),
            });
        },
    });
};
