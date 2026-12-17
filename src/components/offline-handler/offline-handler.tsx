import { useId, useSyncExternalStore } from "react";
import { onlineManager } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import styled from "styled-components";

const OfflineDialog = styled.dialog`
  background: ${(props) => props.theme.colorBackgroundPrimary};
  color: ${(props) => props.theme.textPrimaryColor};
  border: none;
  text-align: center;

  &::backdrop {
    background: ${(props) => props.theme.colorBackgroundPrimary};
  }
`;

const showDialog = (dialog: HTMLDialogElement | null) => {
  if (!dialog) return;
  dialog.showModal();
  return () => dialog.close();
};

export const OfflineHandler: React.FC<{
  children?: React.ReactNode;
}> = ({ children }) => {
  const { t } = useTranslation();
  const titleId = useId();
  const isOnline = useSyncExternalStore(onlineManager.subscribe, () =>
    onlineManager.isOnline(),
  );

  return (
    <>
      {children}
      {!isOnline && (
        <OfflineDialog
          ref={showDialog}
          aria-labelledby={titleId}
          onCancel={(event) => event.preventDefault()}
        >
          <img
            style={{ width: "6rem", height: "auto" }}
            src="/images/edream-logo-512x512.png"
            alt="e-dream logo"
          />
          <h1 id={titleId}>{t("components.offline.title")}</h1>
          <p>{t("components.offline.message")}</p>
        </OfflineDialog>
      )}
    </>
  );
};
