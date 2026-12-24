import { ROUTES } from "../constants/routes.constants.js";
// join paths fn
export const joinPaths = (paths) => {
    return (paths
        // remove leading and trailing slashes
        .map((path) => path?.replace(/^\/|\/$/g, ""))
        // remove empty segments
        .filter(Boolean)
        .join("/"));
};
export const getUserProfileRoute = (user) => {
    return user?.uuid && `${ROUTES.PROFILE}/${user.uuid}`;
};
export const getDisplayedOwnerProfileRoute = (isAdmin, user, displayedOwner) => {
    // always navigate to user for admins
    // for normal users navigate to 'displayed owner' or user instead
    if (isAdmin) {
        return displayedOwner && `${ROUTES.PROFILE}/${displayedOwner?.uuid}`;
    }
    return displayedOwner?.uuid
        ? `${ROUTES.PROFILE}/${displayedOwner?.uuid}`
        : `${ROUTES.PROFILE}/${user?.uuid}`;
};
export const getKeyframeRoute = (uuid) => uuid && `${ROUTES.VIEW_KEYFRAME}/${uuid}`;
