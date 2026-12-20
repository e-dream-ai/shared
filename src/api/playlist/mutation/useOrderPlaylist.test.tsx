// @vitest-environment jsdom
import { QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import queryClient from "@/api/query-client";
import { playlistKeys } from "@/api/playlist/playlist.keys";
import { failWith, fakeApi } from "@/testing/fake-api";
import { useOrderPlaylist } from "./useOrderPlaylist";

const KEY = playlistKeys.items("p");
const SWAP = [
  { id: 1, order: 2 },
  { id: 3, order: 0 },
];

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

type Page = { data: { items: { id: number; order: number }[] } };
const orders = () =>
  queryClient
    .getQueryData<{ pages: Page[] }>(KEY)!
    .pages.flatMap(({ data }) => data.items.map(({ order }) => order));

describe("useOrderPlaylist", () => {
  let api: ReturnType<typeof fakeApi>;
  let reply: (value: unknown) => void;

  beforeEach(() => {
    queryClient.clear();
    queryClient.setQueryData(KEY, {
      pages: [
        {
          data: {
            items: [
              { id: 1, order: 0 },
              { id: 2, order: 1 },
            ],
          },
        },
        { data: { items: [{ id: 3, order: 2 }] } },
      ],
      pageParams: [0, 1],
    });
    api = fakeApi();
    api.mockReturnValue(
      new Promise((resolve) => {
        reply = resolve;
      }),
    );
  });

  const move = async (mode?: "optimistic" | "server-driven") => {
    const { result } = renderHook(() => useOrderPlaylist("p"), { wrapper });
    await act(async () =>
      result.current.mutate({ uuid: "p", values: { order: SWAP }, mode }),
    );
    return result;
  };

  it("shows the new order at once, on every loaded page", async () => {
    await move();

    expect(orders()).toEqual([2, 1, 0]);
    expect(api).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        method: "PUT",
        url: "/v1/playlist/p/order",
        data: { order: SWAP },
      }),
    );

    await act(async () => reply({ success: true }));
    expect(queryClient.getQueryState(KEY)?.isInvalidated).toBe(true);
  });

  it.each([
    ["the request fails", () => failWith(500)],
    ["the backend refuses it", () => ({ success: false, message: "No" })],
  ])("goes back to the old order when %s", async (_name, answer) => {
    const result = await move();
    await act(async () => reply(answer()));

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(orders()).toEqual([0, 1, 2]);
  });

  it("waits for the backend when asked to", async () => {
    await move("server-driven");

    expect(orders()).toEqual([0, 1, 2]);
  });
});
