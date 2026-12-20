import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Spinner } from "../spinner/spinner.js";
import { Overlay } from "./route-loader.styled.js";
export const RouteLoader = () => (_jsxs(Overlay, { role: "status", "aria-live": "polite", children: [_jsx(Spinner, {}), "Loading"] }));
