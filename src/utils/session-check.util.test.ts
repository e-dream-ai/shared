import { AxiosError, type AxiosResponse } from "axios";
import { describe, expect, it } from "vitest";
import {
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

describe("sessionCheckRetryDelay", () => {
  it("doubles from 1s up to 15s", () => {
    expect([0, 1, 2, 3, 4, 50].map(sessionCheckRetryDelay)).toEqual([
      1_000, 2_000, 4_000, 8_000, 15_000, 15_000,
    ]);
  });
});
