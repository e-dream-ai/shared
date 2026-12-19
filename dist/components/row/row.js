import styled from "styled-components";
import { space, width, flexbox, display, grid } from "styled-system";
export const Row = styled.div `
  display: flex;
  border-bottom: ${(props) => props.separator ? `1px solid ${props.theme.textPrimaryColor}` : "0"};
  margin-bottom: 1rem;
  ${space}
  ${width}
  ${flexbox}
  ${grid}
  ${display}
`;
export const Column = styled.div `
  display: flex;
  flex-flow: column;
  ${space}
  ${width}
  ${flexbox}
`;
