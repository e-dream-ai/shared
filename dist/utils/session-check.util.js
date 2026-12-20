import axios from "axios";
const RETRY_DELAY_MS = 1_000;
const RETRY_DELAY_MAX_MS = 15_000;
const BACKEND_FAULT_STATUS = 500;
const BACKEND_FAULT_RETRIES = 3;
export const SESSION_CHECK_TIMEOUT_MS = 15_000;
/**
 * True when a request failed without saying anything about the session: there
 * was no response, or the server was busy or broken.
 */
export const isTemporaryFailure = (error) => {
    if (!axios.isAxiosError(error))
        return false;
    const status = error.response?.status;
    return (status === undefined || status === 408 || status === 429 || status >= 500);
};
const isBackendFault = (error) => axios.isAxiosError(error) && error.response?.status === BACKEND_FAULT_STATUS;
export const createSessionCheckRetry = () => {
    let backendFaults = 0;
    return (_failureCount, error) => {
        if (!isTemporaryFailure(error))
            return false;
        if (!isBackendFault(error))
            return true;
        backendFaults += 1;
        return backendFaults <= BACKEND_FAULT_RETRIES;
    };
};
export const sessionCheckRetryDelay = (failureCount) => Math.min(RETRY_DELAY_MS * 2 ** failureCount, RETRY_DELAY_MAX_MS);
