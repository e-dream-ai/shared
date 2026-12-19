import { useMutation, useQueryClient } from "@tanstack/react-query";
import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import { axiosClient } from "../../../client/axios.client.js";
import { editorProjectKeys } from "../editor-project.keys.js";
export const ARCHIVE_EDITOR_PROJECT_MUTATION_KEY = "archiveEditorProject";
const setArchived = ({ uuid, archived }) => axiosClient
    .request({
    method: archived ? "PUT" : "DELETE",
    url: `/v2/editor-projects/${uuid}/archive`,
    headers: JSON_HEADERS,
})
    .then((res) => res.data);
const withArchived = (response, filters, { uuid, archived }, archivedAt) => {
    const data = response.data;
    if (!data?.projects.some((project) => project.uuid === uuid)) {
        return response;
    }
    const listed = filters?.archived === undefined || filters.archived === archived;
    return {
        ...response,
        data: listed
            ? {
                ...data,
                projects: data.projects.map((project) => project.uuid === uuid ? { ...project, archivedAt } : project),
            }
            : {
                projects: data.projects.filter((project) => project.uuid !== uuid),
                count: Math.max(0, data.count - 1),
            },
    };
};
export const useArchiveEditorProject = ({ onError } = {}) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: setArchived,
        mutationKey: [ARCHIVE_EDITOR_PROJECT_MUTATION_KEY],
        onMutate: async (variables) => {
            await queryClient.cancelQueries({ queryKey: editorProjectKeys.lists() });
            const lists = queryClient.getQueriesData({ queryKey: editorProjectKeys.lists() });
            const archivedAt = variables.archived ? new Date().toISOString() : null;
            lists.forEach(([queryKey, response]) => {
                if (!response)
                    return;
                const filters = queryKey[2];
                queryClient.setQueryData(queryKey, withArchived(response, filters, variables, archivedAt));
            });
            return {
                lists: lists.filter((entry) => Boolean(entry[1])),
            };
        },
        onError: (error, variables, context) => {
            context?.lists.forEach(([queryKey, response]) => queryClient.setQueryData(queryKey, response));
            onError?.(error, variables);
        },
        onSuccess: (response, { uuid }) => {
            const archivedAt = response.data?.archivedAt ?? null;
            queryClient.setQueryData(editorProjectKeys.detail(uuid), (current) => current?.data?.project
                ? {
                    ...current,
                    data: { project: { ...current.data.project, archivedAt } },
                }
                : current);
        },
        onSettled: () => {
            if (queryClient.isMutating({
                mutationKey: [ARCHIVE_EDITOR_PROJECT_MUTATION_KEY],
            }) > 1) {
                return;
            }
            return queryClient.invalidateQueries({
                queryKey: editorProjectKeys.lists(),
            });
        },
    });
};
