import type { Permission } from "../types/role.types.js";
type UsePermissionProps = {
    permission: Permission;
    isOwner?: boolean;
};
declare const usePermission: ({ permission, isOwner, }: UsePermissionProps) => boolean;
export default usePermission;
