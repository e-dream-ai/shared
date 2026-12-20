import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useTranslation } from "react-i18next";
import { formatCostUsd } from "../../utils/model-cost.util.js";
import { Amount, Breakdown, Label, Root, ValueRow, } from "./cost-estimate.styled.js";
export const CostEstimate = ({ amountUsd, breakdown, }) => {
    const { t } = useTranslation();
    if (amountUsd == null)
        return null;
    return (_jsxs(Root, { children: [_jsx(Label, { children: t("components.cost_estimate.label") }), _jsxs(ValueRow, { children: [_jsx(Amount, { children: formatCostUsd(amountUsd) }), breakdown && _jsx(Breakdown, { children: breakdown })] })] }));
};
