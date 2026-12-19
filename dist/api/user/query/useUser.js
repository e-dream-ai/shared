import useApiQuery from "../../shared/useApiQuery.js";
import { userKeys } from "../user.keys.js";
export const useUser = ({ uuid, enabled }) => {
    return useApiQuery(userKeys.detail(uuid), `/v1/user/${uuid}`, enabled === undefined ? {} : { enabled });
};
