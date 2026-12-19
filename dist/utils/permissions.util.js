import { ROLE_PERMISSIONS } from "../constants/permissions.constants.js";
import { ROLES } from "../constants/role.constants.js";
export const getRolePermissions = (role) => {
    if (role === ROLES.ADMIN_GROUP)
        return ROLE_PERMISSIONS[ROLES.ADMIN_GROUP];
    else if (role === ROLES.USER_GROUP)
        return ROLE_PERMISSIONS[ROLES.USER_GROUP];
    else if (role === ROLES.CREATOR_GROUP)
        return ROLE_PERMISSIONS[ROLES.CREATOR_GROUP];
    return [];
};
