import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Anchor } from "../anchor/anchor.js";
import { ModalBody, ModalCloseIcon, ModalHeader, ModalTitle, StyledReactModal, } from "./modal.styled.js";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
const ModalClose = ({ onClick }) => {
    return (_jsx(Anchor, { onClick: onClick, children: _jsx(ModalCloseIcon, { children: _jsx(FontAwesomeIcon, { icon: faClose }) }) }));
};
export const Modal = ({ isOpen = false, title, size = "sm", children, hideModal, }) => {
    return (_jsxs(StyledReactModal
    // Also how the main app knows to stop remote control keys.
    , { 
        // Also how the main app knows to stop remote control keys.
        role: "dialog", "aria-modal": "true", "aria-label": title, size: size, isOpen: isOpen, onBackgroundClick: hideModal, 
        // Escape dismisses, as a click outside does: a confirm reads it as Cancel.
        onEscapeKeydown: hideModal, children: [_jsxs(ModalHeader, { children: [_jsx(ModalTitle, { children: title }), _jsx(ModalClose, { onClick: hideModal })] }), _jsx(ModalBody, { children: children })] }));
};
