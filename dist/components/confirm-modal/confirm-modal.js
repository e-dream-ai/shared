import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from "../button/button.js";
import { Modal } from "../modal/modal.js";
import { Row } from "../row/row.js";
import { useTranslation } from "react-i18next";
import { VoidFunction } from "../../utils/function.util.js";
export const ConfirmModal = ({ isOpen = false, isConfirming = false, title, onConfirm = VoidFunction, confirmText, confirmButtonType = "primary", confirmDisabled = false, onCancel = VoidFunction, text, cancelText, }) => {
    const { t } = useTranslation();
    const hasCancel = cancelText !== "";
    const whenIdle = (action) => isConfirming ? VoidFunction : action;
    return (_jsxs(Modal, { size: "sm", title: title ?? t("modal.confirm.title"), isOpen: isOpen, hideModal: whenIdle(onCancel), children: [_jsx(Row, { children: text }), _jsxs(Row, { justifyContent: "flex-end", children: [hasCancel && (_jsx(Button, { disabled: isConfirming, onClick: whenIdle(onCancel), children: cancelText ?? t("modal.confirm.cancel") })), _jsx(Button, { buttonType: confirmButtonType, isLoading: isConfirming, disabled: confirmDisabled, ml: hasCancel ? "1rem" : "0", onClick: whenIdle(onConfirm), children: confirmText ?? t("modal.confirm.confirm") })] })] }));
};
