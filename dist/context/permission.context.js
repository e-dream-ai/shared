import { jsx as _jsx } from "react/jsx-runtime";
import React from "react";
import useAuth from "../hooks/useAuth.js";
import { getRolePermissions } from "../utils/permissions.util.js";
// Default behaviour for the Permission Provider Context
const defaultBehaviour = {
    isAllowedTo: () => false,
};
// Create context
const PermissionContext = React.createContext(defaultBehaviour);
/**
 *  Receive user permissions as parameter
 */
export const PermissionProvider = ({ children, }) => {
    const { user } = useAuth();
    const permissions = getRolePermissions(user?.role?.name);
    /**
     *  Verify if requested permission is available in array of user permissions
     */
    const isAllowedTo = (props) => {
        if (props.isOwner)
            return true;
        return permissions.includes(props.permission);
    };
    /**
     *  Component will render its children wrapped around a PermissionContext's provide
     */
    return (_jsx(PermissionContext.Provider, { value: { isAllowedTo }, children: children }));
};
export default PermissionContext;
