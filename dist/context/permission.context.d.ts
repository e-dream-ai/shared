import React from "react";
import type { Permission } from "../types/role.types.js";
type PermissionContextType = {
    isAllowedTo: (props: {
        permission: Permission;
        isOwner?: boolean;
    }) => boolean;
};
declare const PermissionContext: React.Context<PermissionContextType>;
/**
 *  Receive user permissions as parameter
 */
export declare const PermissionProvider: React.FC<{
    children?: React.ReactNode;
}>;
export default PermissionContext;
