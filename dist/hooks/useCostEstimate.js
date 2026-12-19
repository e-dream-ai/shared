import { useTranslation } from "react-i18next";
import { estimateUnitCostUsd } from "../utils/model-cost.util.js";
export const useCostEstimate = ({ model, params, count, breakdownKey, }) => {
    const { t } = useTranslation();
    const unitCostUsd = estimateUnitCostUsd(model, params);
    const totalCostUsd = unitCostUsd != null && count > 0 ? unitCostUsd * count : null;
    const costBreakdown = count > 1 ? t(breakdownKey, { count }) : undefined;
    return { totalCostUsd, costBreakdown };
};
