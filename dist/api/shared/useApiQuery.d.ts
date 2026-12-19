import type { AxiosError } from "axios";
import type { UseQueryResult, QueryKey, UseQueryOptions } from "@tanstack/react-query";
import type { ApiResponse } from "../../types/api.types.js";
type ApiQueryOptions<T> = Omit<UseQueryOptions<ApiResponse<T>, AxiosError>, "queryKey" | "queryFn">;
declare function useApiQuery<T>(queryKey: QueryKey, endpoint: string, options?: ApiQueryOptions<T>): UseQueryResult<ApiResponse<T>, AxiosError>;
export default useApiQuery;
