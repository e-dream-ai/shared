export declare const SESSION_CHECK_TIMEOUT_MS = 15000;
/**
 * True when a request failed without saying anything about the session: there
 * was no response, or the server was busy or broken.
 */
export declare const isTemporaryFailure: (error: unknown) => boolean;
export declare const createSessionCheckRetry: () => (_failureCount: number, error: unknown) => boolean;
export declare const sessionCheckRetryDelay: (failureCount: number) => number;
