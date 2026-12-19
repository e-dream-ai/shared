import { useMutation } from "@tanstack/react-query";
import { axiosClient } from "../../client/axios.client.js";
export const LOGOUT_MUTATION_KEY = "logout";
const logout = () => axiosClient.post(`/v2/auth/logout`).then((res) => res.data);
export const useLogout = () => useMutation({
    mutationFn: logout,
    mutationKey: [LOGOUT_MUTATION_KEY],
});
export default useLogout;
