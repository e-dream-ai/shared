import { describe, expect, it } from "vitest";
import { nextPageByCount } from "./pagination";

type Page = { items: number; total: number };

const pages = (total: number, ...counts: number[]): Page[] =>
  counts.map((items) => ({ items, total }));

describe("nextPageByCount", () => {
  const next = (loaded: Page[], options?: { stopOnEmptyPage?: boolean }) =>
    nextPageByCount<Page>(
      ({ items }) => items,
      ({ total }) => total,
      options,
    )(loaded.at(-1)!, loaded);

  it("asks for the next page until everything is loaded", () => {
    expect(next(pages(50, 24))).toBe(1);
    expect(next(pages(50, 24, 24))).toBe(2);
    expect(next(pages(50, 24, 24, 2))).toBeUndefined();
    expect(next(pages(0, 0))).toBeUndefined();
  });

  it("goes by the latest total", () => {
    const [first, second] = [...pages(50, 24), ...pages(48, 24)];
    expect(next([first!, second!])).toBeUndefined();
  });

  it("can stop at an empty page, when the total is too high", () => {
    expect(next(pages(50, 24, 0), { stopOnEmptyPage: true })).toBeUndefined();
    expect(next(pages(50, 24, 0))).toBe(2);
  });
});
