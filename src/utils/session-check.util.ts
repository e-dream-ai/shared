import axios from "axios";

const RETRY_DELAY_MS = 1_000;
const RETRY_DELAY_MAX_MS = 15_000;

/**
 * True when a request failed without saying anything about the session: there
 * was no response, or the server was busy or broken.
 */
export const isTemporaryFailure = (error: unknown): boolean => {
  if (!axios.isAxiosError(error)) return false;
  const status = error.response?.status;
  return (
    status === undefined || status === 408 || status === 429 || status >= 500
  );
};

export const sessionCheckRetryDelay = (failureCount: number): number =>
  Math.min(RETRY_DELAY_MS * 2 ** failureCount, RETRY_DELAY_MAX_MS);
