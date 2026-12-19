import { useEffect } from "react";
import { axiosClient } from "../client/axios.client.js";
import { getSharedConfig } from "../config/shared-config.js";
let onUnauthorized;
let isInstalled = false;
let isHandlingUnauthorized = false;
const addClientHeaders = (config) => {
    config.headers["Edream-Client-Type"] = "react";
    config.headers["Edream-Client-Version"] = getSharedConfig().clientVersion;
    return config;
};
const handleUnauthorized = async (error) => {
    if (error?.response?.status === 401 &&
        !error.config?.skipUnauthorizedHandler &&
        onUnauthorized &&
        !isHandlingUnauthorized) {
        isHandlingUnauthorized = true;
        try {
            await onUnauthorized();
        }
        finally {
            isHandlingUnauthorized = false;
        }
    }
    return Promise.reject(error);
};
const installInterceptors = () => {
    if (isInstalled)
        return;
    isInstalled = true;
    axiosClient.interceptors.request.use(addClientHeaders);
    axiosClient.interceptors.response.use(undefined, handleUnauthorized);
};
export const useHttpInterceptors = (handler) => {
    useEffect(() => {
        onUnauthorized = handler;
    }, [handler]);
    useEffect(installInterceptors, []);
};
