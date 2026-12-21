// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  claimEditorProjectLock,
  EDITOR_SESSION_ID,
  isProjectLocked,
  releaseEditorProjectLock,
} from "@/api/editor-project/editor-project-lock";
import {
  editorProjectKeys,
  type EditorProjectListFilters,
} from "@/api/editor-project/editor-project.keys";
import { failWith, fakeApi } from "@/testing/fake-api";
import type { EditorProject } from "@/types/editor-project.types";
import { useArchiveEditorProject } from "./useArchiveEditorProject";
import {
  isEditorProjectConflict,
  useUpdateEditorProject,
} from "./useUpdateEditorProject";

const project = (uuid: string, overrides: Partial<EditorProject> = {}) =>
  ({
    uuid,
    name: uuid,
    revision: 1,
    archivedAt: null,
    ...overrides,
  }) as EditorProject;

const LOCKED_AT = "2026-12-01T10:00:00.000Z";
const lockedReply = () =>
  failWith(423, { data: { lock: { lockedAt: LOCKED_AT } } });

let queryClient: QueryClient;
let api: ReturnType<typeof fakeApi>;

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

const errorOf = (promise: Promise<unknown>) =>
  promise.then(
    () => undefined,
    (error: unknown) => error,
  );

beforeEach(() => {
  queryClient = new QueryClient();
  api = fakeApi();
});

describe("the editor project lock", () => {
  it("is claimed and released for this tab", async () => {
    api.mockReturnValue({ success: true });

    await claimEditorProjectLock("a");
    await claimEditorProjectLock("a", true);
    await releaseEditorProjectLock("a");

    const url = "/v2/editor-projects/a/lock";
    expect(api.mock.calls.map(([request]) => request)).toEqual([
      expect.objectContaining({
        method: "PUT",
        url,
        data: { sessionId: EDITOR_SESSION_ID, force: false },
      }),
      expect.objectContaining({
        method: "PUT",
        url,
        data: { sessionId: EDITOR_SESSION_ID, force: true },
      }),
      expect.objectContaining({
        method: "DELETE",
        url,
        params: { sessionId: EDITOR_SESSION_ID },
      }),
    ]);
  });

  it("says since when another tab has it", async () => {
    api.mockReturnValue(lockedReply());
    const error = await errorOf(claimEditorProjectLock("a"));

    expect(isProjectLocked(error)).toBe(true);
    expect(error).toMatchObject({ lockedAt: LOCKED_AT });
  });

  it("does not take another failure for a lock", async () => {
    api.mockReturnValue(failWith(500));

    expect(isProjectLocked(await errorOf(claimEditorProjectLock("a")))).toBe(
      false,
    );
  });
});

describe("useUpdateEditorProject", () => {
  const save = async () => {
    const { result } = renderHook(() => useUpdateEditorProject(), { wrapper });
    let error: unknown;
    await act(async () => {
      error = await errorOf(
        result.current.mutateAsync({ uuid: "a", revision: 1, name: "Mine" }),
      );
    });
    return error;
  };
  const cached = () => queryClient.getQueryData(editorProjectKeys.detail("a"));

  it("sends the revision it is based on and who saves, and keeps the answer", async () => {
    const answer = {
      success: true,
      data: { project: project("a", { revision: 2 }) },
    };
    api.mockReturnValue(answer);

    expect(await save()).toBeUndefined();

    expect(api).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        method: "PUT",
        url: "/v2/editor-projects/a",
        data: { revision: 1, name: "Mine", sessionId: EDITOR_SESSION_ID },
      }),
    );
    expect(cached()).toEqual(answer);
  });

  it("hands over the other version when the project changed elsewhere", async () => {
    const theirs = project("a", { revision: 5, name: "Theirs" });
    api.mockReturnValue(
      failWith(409, { message: "Changed", data: { project: theirs } }),
    );

    const error = await save();

    expect(isEditorProjectConflict(error)).toBe(true);
    expect(error).toMatchObject({ message: "Changed", serverProject: theirs });
    expect(cached()).toEqual({ success: true, data: { project: theirs } });
  });

  it("tells a locked project from a conflict", async () => {
    api.mockReturnValue(lockedReply());
    const error = await save();

    expect(isProjectLocked(error)).toBe(true);
    expect(isEditorProjectConflict(error)).toBe(false);
  });

  it("passes on any other error, and does not save twice", async () => {
    api.mockReturnValue(failWith(500));

    expect(await save()).toMatchObject({ response: { status: 500 } });
    expect(api).toHaveBeenCalledTimes(1);
    expect(cached()).toBeUndefined();
  });
});

describe("useArchiveEditorProject", () => {
  const ALL: EditorProjectListFilters = {};
  const ACTIVE: EditorProjectListFilters = { archived: false };
  const ARCHIVED: EditorProjectListFilters = { archived: true };

  const setList = (
    filters: EditorProjectListFilters,
    projects: EditorProject[],
  ) =>
    queryClient.setQueryData(editorProjectKeys.list(filters), {
      success: true,
      data: { projects, count: projects.length },
    });
  const list = (filters: EditorProjectListFilters) => {
    const response = queryClient.getQueryData<{
      data: { projects: EditorProject[]; count: number };
    }>(editorProjectKeys.list(filters));
    return response!.data;
  };
  const uuids = (filters: EditorProjectListFilters) =>
    list(filters).projects.map(({ uuid }) => uuid);

  const setup = (onError?: () => void) =>
    renderHook(() => useArchiveEditorProject({ onError }), { wrapper }).result;

  const pendingReply = () => {
    let reply: (value: unknown) => void = () => undefined;
    api.mockReturnValueOnce(
      new Promise((resolve) => {
        reply = resolve;
      }),
    );
    return (value: unknown) => reply(value);
  };

  beforeEach(() => {
    setList(ALL, [project("a"), project("b")]);
    setList(ACTIVE, [project("a"), project("b")]);
    setList(ARCHIVED, []);
  });

  it("takes the project out of the lists at once, before the backend answers", async () => {
    const reply = pendingReply();
    const archive = setup();
    const archivedAt = "2026-12-02T00:00:00.000Z";
    queryClient.setQueryData(editorProjectKeys.detail("a"), {
      success: true,
      data: { project: project("a") },
    });

    await act(async () =>
      archive.current.mutate({ uuid: "a", archived: true }),
    );

    expect(uuids(ACTIVE)).toEqual(["b"]);
    expect(list(ACTIVE).count).toBe(1);
    expect(uuids(ALL)).toEqual(["a", "b"]);
    expect(list(ALL).projects[0]?.archivedAt).toEqual(expect.any(String));

    await act(async () =>
      reply({ success: true, data: { uuid: "a", archivedAt } }),
    );
    expect(api).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        method: "PUT",
        url: "/v2/editor-projects/a/archive",
      }),
    );
    expect(
      queryClient.getQueryData(editorProjectKeys.detail("a")),
    ).toMatchObject({ data: { project: { uuid: "a", archivedAt } } });
  });

  it("restores a project", async () => {
    setList(ARCHIVED, [project("c", { archivedAt: LOCKED_AT })]);
    api.mockReturnValue({
      success: true,
      data: { uuid: "c", archivedAt: null },
    });

    const archive = setup();
    await act(async () =>
      archive.current.mutate({ uuid: "c", archived: false }),
    );

    expect(api.mock.calls[0]?.[0].method).toBe("DELETE");
    expect(uuids(ARCHIVED)).toEqual([]);
  });

  it("puts the project back when it fails", async () => {
    api.mockReturnValue(failWith(500));
    const onError = vi.fn();

    const archive = setup(onError);
    await act(async () =>
      archive.current.mutate({ uuid: "a", archived: true }),
    );

    expect(uuids(ACTIVE)).toEqual(["a", "b"]);
    expect(list(ACTIVE).count).toBe(2);
    expect(onError).toHaveBeenCalledTimes(1);
  });

  it("loads the lists again after the last of several, so none comes back", async () => {
    const invalidate = vi.spyOn(queryClient, "invalidateQueries");
    const replyA = pendingReply();
    const replyB = pendingReply();
    const archive = setup();
    await act(async () => {
      archive.current.mutate({ uuid: "a", archived: true });
      archive.current.mutate({ uuid: "b", archived: true });
    });

    await act(async () => replyA({ success: true }));
    expect(invalidate).not.toHaveBeenCalled();
    await act(async () => replyB({ success: true }));
    expect(invalidate).toHaveBeenCalledExactlyOnceWith({
      queryKey: editorProjectKeys.lists(),
    });
    expect(uuids(ACTIVE)).toEqual([]);
  });
});
