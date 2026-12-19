import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import isPropValid from "@emotion/is-prop-valid";
import { StyleSheetManager, ThemeProvider, createGlobalStyle, } from "styled-components";
import { PrimaryTheme } from "../constants/colors.constants.js";
const forwardValidHtmlProps = (prop, target) => typeof target !== "string" || isPropValid(prop);
const GlobalStyle = createGlobalStyle `
  * { box-sizing: border-box; }

  html, body, #root {
    background: #000;
    color: #555;
    margin: 0;
    font-family: "Lato", sans-serif;
    font-size: 16px;
  }
`;
export const StyledProvider = ({ children, }) => (_jsx(StyleSheetManager, { shouldForwardProp: forwardValidHtmlProps, enableVendorPrefixes: true, children: _jsxs(ThemeProvider, { theme: PrimaryTheme, children: [_jsx(GlobalStyle, {}), children] }) }));
