import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styled from "styled-components";
// Error Fallback Component
const StyledErrorFallback = styled.div `
  padding: 2rem;
`;
export const ErrorFallback = ({ error }) => (_jsxs(StyledErrorFallback, { children: [_jsx("h2", { children: "Something went wrong." }), _jsxs("details", { style: { whiteSpace: "pre-wrap" }, children: [error && error.toString(), _jsx("br", {})] })] }));
