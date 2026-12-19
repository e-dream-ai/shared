import styled from "styled-components";
import { MainAppLink } from "@/components/main-app-link/main-app-link";

const TABLET = "64em";

export const StyledFooter = styled.footer`
  display: flex;
  justify-content: center;
  width: 100%;
  z-index: 2;
  overflow: hidden;
  bottom: 0;
  font-family: "Lato", sans-serif;
  font-size: 0.875rem;
  color: ${(props) => props.theme.textPrimaryColor};
  padding: 0.875rem;
  line-height: 1.4;
  background: ${(props) => props.theme.colorBackgroundTertiary};

  .reverse {
    color: ${(props) => props.theme.textTertiaryColor};
  }
`;

export const FooterRow = styled.div`
  display: flex;
  flex: auto;
  flex-flow: row;
  max-width: 1024px;
  align-self: center;

  @media (max-width: ${TABLET}) {
    flex-flow: column;
  }
`;

export const FooterCol = styled.div`
  display: flex;
  flex: auto;
  flex-flow: row;
  align-items: center;
  justify-content: center;
  margin: 0;
  gap: 1rem;

  p {
    margin: 0;
  }

  @media (max-width: ${TABLET}) {
    margin-bottom: 1rem;
    font-size: 0.8rem;
  }
`;

export const FooterLink = styled(MainAppLink)`
  color: ${(props) => props.theme.colorPrimary};
  text-decoration: none;
  transition: color linear 0.2s;

  &:hover {
    color: ${(props) => props.theme.colorSecondary};
  }
`;

export const SmallPrint = styled.div<{ $size: string }>`
  display: flex;
  justify-content: center;
  font-size: ${(props) => props.$size};
  color: ${(props) => props.theme.colorPrimary};
`;
