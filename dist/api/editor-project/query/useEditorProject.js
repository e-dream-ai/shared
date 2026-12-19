import { JSON_HEADERS } from "../../../constants/auth.constants.js";
import useApiQuery from "../../shared/useApiQuery.js";
import { axiosClient } from "../../../client/axios.client.js";
import { editorProjectKeys } from "../editor-project.keys.js";
export const editorProjectPath = (uuid) => `/v2/editor-projects/${uuid ?? ""}`;
export const editorProjectDetailQuery = (uuid) => ({
    queryKey: editorProjectKeys.detail(uuid),
    queryFn: () => axiosClient
        .get(editorProjectPath(uuid), {
        headers: JSON_HEADERS,
    })
        .then((res) => res.data),
    staleTime: Infinity,
});
export const useEditorProject = (uuid, enabled = true) => useApiQuery(editorProjectKeys.detail(uuid), editorProjectPath(uuid), {
    enabled: enabled && Boolean(uuid),
    staleTime: Infinity,
    placeholderData: undefined,
});
