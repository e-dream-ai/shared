import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useId, useSyncExternalStore } from "react";
import { onlineManager } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import styled from "styled-components";
const OfflineDialog = styled.dialog `
  background: ${(props) => props.theme.colorBackgroundPrimary};
  color: ${(props) => props.theme.textPrimaryColor};
  border: none;
  text-align: center;

  &::backdrop {
    background: ${(props) => props.theme.colorBackgroundPrimary};
  }
`;
const showDialog = (dialog) => {
    if (!dialog)
        return;
    dialog.showModal();
    return () => dialog.close();
};
export const OfflineHandler = ({ children }) => {
    const { t } = useTranslation();
    const titleId = useId();
    const isOnline = useSyncExternalStore(onlineManager.subscribe, () => onlineManager.isOnline());
    return (_jsxs(_Fragment, { children: [children, !isOnline && (_jsxs(OfflineDialog, { ref: showDialog, "aria-labelledby": titleId, onCancel: (event) => event.preventDefault(), children: [_jsx("img", { style: { width: "6rem", height: "auto" }, src: "/images/edream-logo-512x512.png", alt: "e-dream logo" }), _jsx("h1", { id: titleId, children: t("components.offline.title") }), _jsx("p", { children: t("components.offline.message") })] }))] }));
};
