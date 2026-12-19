import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "../../constants/routes.constants.js";
import { NoticeRow, Root, SettingsLink } from "./credit-limit-notice.styled.js";
export const CreditLimitNotice = ({ overBudget = true, canManageKey, resetIn, }) => {
    const { t } = useTranslation();
    if (!overBudget) {
        return null;
    }
    return (_jsx(NoticeRow, { children: canManageKey ? (_jsxs(Root, { children: [_jsx("span", { children: t("components.credit_limit_notice.over_credits") }), _jsxs(SettingsLink, { to: ROUTES.MY_PROFILE, children: [t("components.credit_limit_notice.add_key"), _jsx(ArrowRight, { size: 13, "aria-hidden": true })] })] })) : (_jsxs(Root, { children: [_jsx("span", { children: t("components.credit_limit_notice.out_of_credits") }), resetIn && (_jsx("span", { children: t("components.credit_limit_notice.resets_in", { time: resetIn }) }))] })) }));
};
