import { AxiosError, type AxiosResponse } from "axios";
import { describe, expect, it } from "vitest";
import {
  createSessionCheckRetry,
  isTemporaryFailure,
  sessionCheckRetryDelay,
} from "./session-check.util";

const failure = (status?: number) =>
  new AxiosError(
    "failed",
    undefined,
    undefined,
    undefined,
    status === undefined ? undefined : ({ status } as AxiosResponse),
  );

describe("isTemporaryFailure", () => {
  it("is true when there was no response", () => {
    expect(isTemporaryFailure(failure())).toBe(true);
  });

  it.each([408, 429, 500, 502, 503, 504])("is true for %i", (status) => {
    expect(isTemporaryFailure(failure(status))).toBe(true);
  });

  it.each([400, 401, 403, 404])("is false for %i", (status) => {
    expect(isTemporaryFailure(failure(status))).toBe(false);
  });

  it("is false for an error that is not from a request", () => {
    expect(isTemporaryFailure(new Error("bug"))).toBe(false);
  });
});

describe("createSessionCheckRetry", () => {
  const retryAll = (statuses: Array<number | undefined>) => {
    const retry = createSessionCheckRetry();
    return statuses.map((status, index) => retry(index, failure(status)));
  };

  it.each([undefined, 408, 429, 502, 503, 504])(
    "keeps retrying when the backend can't be reached: %s",
    (status) => {
      expect(retryAll(Array<typeof status>(50).fill(status))).not.toContain(
        false,
      );
    },
  );

  it("gives up on a 500 after three retries", () => {
    expect(retryAll([500, 500, 500, 500])).toEqual([true, true, true, false]);
  });

  it("does not count other failures towards the 500 limit", () => {
    expect(retryAll([undefined, 503, 502, 504, 500])).toEqual([
      true,
      true,
      true,
      true,
      true,
    ]);
  });

  it("does not retry when the session is refused", () => {
    expect(retryAll([401])).toEqual([false]);
  });

  it("counts 500s separately for each session check", () => {
    expect(retryAll([500, 500, 500])).not.toContain(false);
    expect(retryAll([500])).toEqual([true]);
  });
});

describe("sessionCheckRetryDelay", () => {
  it("doubles from 1s up to 15s", () => {
    expect([0, 1, 2, 3, 4, 50].map(sessionCheckRetryDelay)).toEqual([
      1_000, 2_000, 4_000, 8_000, 15_000, 15_000,
    ]);
  });
});
