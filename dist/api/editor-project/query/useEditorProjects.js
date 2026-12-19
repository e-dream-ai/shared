import { keepPreviousData } from "@tanstack/react-query";
import useApiQuery from "../../shared/useApiQuery.js";
import useAuth from "../../../hooks/useAuth.js";
import { editorProjectKeys } from "../editor-project.keys.js";
export const EDITOR_PROJECT_LIST_STALE_TIME = 30_000;
const buildQueryString = (filters) => {
    const params = new URLSearchParams();
    if (filters.editorId)
        params.set("editorId", filters.editorId);
    if (filters.playlistUuid)
        params.set("playlistUuid", filters.playlistUuid);
    if (filters.dreamUuid)
        params.set("dreamUuid", filters.dreamUuid);
    if (filters.search)
        params.set("search", filters.search);
    if (filters.archived !== undefined) {
        params.set("archived", String(filters.archived));
    }
    if (filters.take !== undefined)
        params.set("take", String(filters.take));
    if (filters.skip !== undefined)
        params.set("skip", String(filters.skip));
    const query = params.toString();
    return query ? `?${query}` : "";
};
export const useEditorProjects = ({ enabled = true, keepPreviousData: keepsPreviousData = true, ...filters } = {}) => {
    const { user } = useAuth();
    return useApiQuery(editorProjectKeys.list(filters), `/v2/editor-projects${buildQueryString(filters)}`, {
        refetchOnMount: true,
        enabled: enabled && Boolean(user),
        staleTime: EDITOR_PROJECT_LIST_STALE_TIME,
        placeholderData: keepsPreviousData ? keepPreviousData : undefined,
    });
};
const useFirstEditorProject = (filters, enabled) => {
    const query = useEditorProjects({
        ...filters,
        take: 1,
        enabled,
        keepPreviousData: false,
    });
    return { ...query, project: query.data?.data?.projects?.[0] };
};
export const useEditorProjectByPlaylist = (playlistUuid, enabled = true) => useFirstEditorProject({ playlistUuid }, enabled && Boolean(playlistUuid));
export const useEditorProjectByDream = (dreamUuid, enabled = true) => useFirstEditorProject({ dreamUuid }, enabled && Boolean(dreamUuid));
