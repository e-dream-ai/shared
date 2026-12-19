declare module "axios" {
    interface AxiosRequestConfig {
        skipUnauthorizedHandler?: boolean;
    }
}
export declare const axiosClient: import("axios").AxiosInstance;
