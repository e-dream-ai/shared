import { jsx as _jsx } from "react/jsx-runtime";
import { ToastContainer } from "react-toastify";
import { AUTO_CLOSE_MS } from "../../constants/toast.constants.js";
export const ToastRoot = () => (_jsx(ToastContainer, { theme: "dark", position: "bottom-right", autoClose: AUTO_CLOSE_MS, closeOnClick: true, draggable: true }));
