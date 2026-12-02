import axios from "axios";
import { getSharedConfig } from "@/config/shared-config";

declare module "axios" {
  interface AxiosRequestConfig {
    skipUnauthorizedHandler?: boolean;
  }
}

export const axiosClient = axios.create({
  withCredentials: true,
});

axiosClient.interceptors.request.use((config) => {
  config.baseURL ??= getSharedConfig().apiUrl;
  return config;
});
