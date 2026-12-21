import type { ApiResponse } from "../../types/api.types.js";
export declare const LOGOUT_MUTATION_KEY = "logout";
type LogoutResponse = ApiResponse<unknown>;
export declare const useLogout: () => import("@tanstack/react-query").UseMutationResult<LogoutResponse, Error, void, unknown>;
export default useLogout;
