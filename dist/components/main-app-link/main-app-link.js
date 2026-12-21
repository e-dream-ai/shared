import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext } from "react";
import { Link } from "react-router-dom";
const MainAppOriginContext = createContext(undefined);
export const MainAppOriginProvider = MainAppOriginContext.Provider;
export const MainAppLink = ({ to, ...props }) => {
    const origin = useContext(MainAppOriginContext);
    return origin ? (_jsx("a", { href: new URL(to, origin).href, ...props })) : (_jsx(Link, { to: to, ...props }));
};
