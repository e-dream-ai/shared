// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { failWith, fakeApi } from "@/testing/fake-api";
import { useUploadImageDream } from "./useUploadImageDream";

const MB = 1024 * 1024;

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

const imageOf = (megabytes: number) =>
  new File([new Uint8Array(megabytes * MB)], "My image.v2.JPG", {
    type: "image/jpeg",
  });

const stored = (partNumber: number) =>
  new Response(null, { headers: { ETag: `"etag-${partNumber}"` } });

describe("useUploadImageDream", () => {
  let api: ReturnType<typeof fakeApi>;
  let finalDream: Record<string, unknown>;
  const put = vi.fn<(url: string, init: RequestInit) => Promise<Response>>();

  const upload = async (file: File) => {
    const onProgress = vi.fn<(percent: number) => void>();
    const onUploadComplete = vi.fn();
    const { result } = renderHook(() => useUploadImageDream(), { wrapper });
    let uploaded: unknown;
    let error: unknown;
    await act(async () => {
      await result.current
        .mutateAsync({ file, onProgress, onUploadComplete })
        .then(
          (value) => (uploaded = value),
          (reason: unknown) => (error = reason),
        );
    });
    return { uploaded, error, onProgress, onUploadComplete };
  };

  const requests = (path: string) =>
    api.mock.calls.map(([r]) => r).filter(({ url }) => url.endsWith(path));
  const deleted = () =>
    api.mock.calls.filter(([{ method }]) => method === "DELETE");

  beforeEach(() => {
    finalDream = { name: "Saved name", video: "https://cdn/image.jpg" };
    api = fakeApi();
    api.mockImplementation(({ method, url, data }) => {
      if (url.endsWith("/create-multipart-upload")) {
        const { parts } = data as { parts: number };
        return {
          data: {
            dream: { uuid: "dream-1" },
            uploadId: "upload-1",
            urls: Array.from(
              { length: parts },
              (_, i) => `https://r2/${i + 1}`,
            ),
          },
        };
      }
      if (url.endsWith("/refresh-multipart-upload-url")) {
        const { part } = data as { part: number };
        return { data: { url: `https://r2/${part}?fresh` } };
      }
      return method === "GET" ? { data: { dream: finalDream } } : {};
    });
    put.mockReset();
    put.mockImplementation(async (url) =>
      stored(Number(new URL(url).pathname.slice(1))),
    );
    vi.stubGlobal("fetch", put);
  });

  afterEach(() => vi.unstubAllGlobals());

  it("uploads in parts of 5 MB and completes them in order", async () => {
    // The first part finishes last.
    put.mockImplementationOnce(async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      return stored(1);
    });

    const { uploaded, onProgress, onUploadComplete } = await upload(
      imageOf(12),
    );

    expect(requests("/create-multipart-upload")[0]?.data).toEqual({
      name: "My image.v2",
      extension: "jpg",
      parts: 3,
      mediaType: "image",
    });
    expect(put.mock.calls.map(([, { body }]) => (body as Blob).size)).toEqual([
      5 * MB,
      5 * MB,
      2 * MB,
    ]);
    expect(requests("/complete-multipart-upload")[0]).toMatchObject({
      url: "/v1/dream/dream-1/complete-multipart-upload",
      data: {
        uploadId: "upload-1",
        extension: "jpg",
        processed: false,
        parts: [
          { ETag: "etag-1", PartNumber: 1 },
          { ETag: "etag-2", PartNumber: 2 },
          { ETag: "etag-3", PartNumber: 3 },
        ],
      },
    });
    expect(uploaded).toEqual({
      dreamUuid: "dream-1",
      imageUrl: "https://cdn/image.jpg",
      name: "Saved name",
    });
    expect(onUploadComplete).toHaveBeenCalledExactlyOnceWith("dream-1");

    const percents = onProgress.mock.calls.map(([percent]) => percent);
    expect(percents).toEqual([...percents].sort((a, b) => a - b));
    expect(percents.at(-1)).toBe(100);
  });

  it("falls back to the original file and the thumbnail for the image", async () => {
    finalDream = { original_video: "original", thumbnail: "thumbnail" };
    expect((await upload(imageOf(1))).uploaded).toMatchObject({
      imageUrl: "original",
      name: "My image.v2",
    });

    finalDream = { thumbnail: "thumbnail" };
    expect((await upload(imageOf(1))).uploaded).toMatchObject({
      imageUrl: "thumbnail",
    });
  });

  it("tries a failed part again with a new URL", async () => {
    put
      .mockResolvedValueOnce(new Response(null, { status: 403 }))
      .mockRejectedValueOnce(new TypeError("Failed to fetch"));

    const { uploaded } = await upload(imageOf(1));

    expect(uploaded).toBeDefined();
    expect(put.mock.calls.map(([url]) => url)).toEqual([
      "https://r2/1",
      "https://r2/1?fresh",
      "https://r2/1?fresh",
    ]);
  });

  it("deletes the dream when a part keeps failing", async () => {
    put.mockResolvedValue(new Response(null, { status: 500 }));

    const { error, onUploadComplete } = await upload(imageOf(1));

    expect(error).toMatchObject({ message: "Chunk 1 upload failed: 500" });
    expect(put).toHaveBeenCalledTimes(3);
    expect(deleted()).toEqual([
      [expect.objectContaining({ url: "/v1/dream/dream-1" })],
    ]);
    expect(requests("/complete-multipart-upload")).toEqual([]);
    expect(onUploadComplete).not.toHaveBeenCalled();
  });

  it("reports why it failed, also when the delete fails", async () => {
    const answer = api.getMockImplementation()!;
    api.mockImplementation((request) =>
      request.method === "DELETE" ||
      request.url.endsWith("/complete-multipart-upload")
        ? failWith(request.method === "DELETE" ? 404 : 500)
        : answer(request),
    );

    const { error } = await upload(imageOf(1));

    expect(error).toMatchObject({ response: { status: 500 } });
    expect(deleted()).toHaveLength(1);
  });
});
