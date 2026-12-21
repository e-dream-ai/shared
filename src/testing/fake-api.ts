import { AxiosError, AxiosHeaders } from "axios";
import { vi } from "vitest";
import { axiosClient } from "@/client/axios.client";

export type ApiRequest = {
  method: string;
  url: string;
  data?: unknown;
  params?: unknown;
};

class HttpFailure {
  constructor(
    readonly status: number,
    readonly data: unknown,
  ) {}
}

/** Return this from a fake API to answer a request with an error status. */
export const failWith = (status: number, data?: unknown) =>
  new HttpFailure(status, data);

/** Throw this from a fake API when no answer should come back. */
export const networkError = () => new AxiosError("Network Error");

/**
 * Answers every request of `axiosClient` with what the returned mock returns.
 * The interceptors still run, only the network is replaced.
 */
export const fakeApi = () => {
  const respond = vi.fn<(request: ApiRequest) => unknown>(({ method, url }) => {
    throw new Error(`request without a fake answer: ${method} ${url}`);
  });

  axiosClient.defaults.adapter = async (config) => {
    const result = await respond({
      method: (config.method ?? "get").toUpperCase(),
      url: config.url ?? "",
      data:
        typeof config.data === "string" ? JSON.parse(config.data) : config.data,
      params: config.params,
    });
    const response = {
      status: 200,
      statusText: "",
      headers: new AxiosHeaders(),
      config,
    };
    if (result instanceof HttpFailure) {
      const { status, data } = result;
      throw new AxiosError("Request failed", undefined, config, null, {
        ...response,
        status,
        data,
      });
    }
    return { ...response, data: result };
  };

  return respond;
};
