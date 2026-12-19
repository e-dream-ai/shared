import { jsx as _jsx } from "react/jsx-runtime";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";
const StyledSpinner = styled.span `
  color: ${(props) => props.theme.textBodyColor};
`;
export const Spinner = (props) => (_jsx(StyledSpinner, { ...props, children: _jsx(FontAwesomeIcon, { icon: faSpinner, spin: true }) }));
