import styled, { css } from "styled-components";
import { display, space } from "styled-system";
import { Link } from "react-router-dom";
const accent = css `
  color: ${(props) => props.theme.textAccentColor};
  text-decoration: underline;
`;
const AnchorType = {
    default: accent,
    primary: accent,
    secondary: css `
    color: ${(props) => props.theme.colorPrimary};
    text-decoration: none;
  `,
    tertiary: css `
    color: ${(props) => props.theme.textPrimaryColor};
  `,
    success: css ``,
    danger: css ``,
};
const anchorStyles = css `
  ${(props) => AnchorType[props.type || "primary"]}
  ${display}
  ${space}
  cursor: pointer;
  -webkit-transition:
    color linear 0.2s,
    background-color linear 0.2s,
    border-color linear 0.2s;
  transition:
    color linear 0.2s,
    background-color linear 0.2s,
    border-color linear 0.2s;

  &:hover {
    color: ${(props) => props.theme.colorSecondary};
  }
`;
export const Anchor = styled.a `
  ${anchorStyles}
`;
export const AnchorLink = styled(Link) `
  ${anchorStyles}
`;
