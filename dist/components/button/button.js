import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ButtonAfter, ButtonBefore, StyledButton } from "./button.styled.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
export const Button = ({ children, before, after, isLoading, disabled, size = "md", buttonType = "primary", transparent, ...props }) => (_jsxs(StyledButton, { size: size, disabled: isLoading || disabled, buttonType: buttonType, transparent: transparent, ...props, children: [before && _jsx(ButtonBefore, { className: "button-before", children: before }), children, after && !isLoading && (_jsx(ButtonAfter, { className: "button-after", children: after })), isLoading && (_jsx(ButtonAfter, { children: _jsx(FontAwesomeIcon, { icon: faSpinner, spin: true }) })), _jsx("div", { className: "overlay" })] }));
