import PermissionContext from "../context/permission.context.js";
import { useContext } from "react";
const usePermission = ({ permission, isOwner, }) => {
    const { isAllowedTo } = useContext(PermissionContext);
    return isAllowedTo({ permission, isOwner });
};
export default usePermission;
