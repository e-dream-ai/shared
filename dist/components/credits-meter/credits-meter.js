import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useTranslation } from "react-i18next";
import { deriveCredits, formatResetIn, formatUsd } from "../../utils/credits.util.js";
import { Amount, Fill, FlowFill, FlowSheen, Label, LOW_THRESHOLD, SubText, TopRow, Track, Wrapper, } from "./credits-meter.styled.js";
export const CreditsMeter = ({ user, compact, }) => {
    const { t } = useTranslation();
    if (user?.dailyQuotaUsd === null) {
        return (_jsxs(Wrapper, { "$compact": compact, "aria-label": t("components.credits_meter.label"), children: [_jsxs(TopRow, { children: [_jsx(Label, { "$compact": compact, children: t("components.credits_meter.label") }), _jsx(Amount, { "$compact": compact, "$unlimited": true, children: t("components.credits_meter.unlimited") })] }), _jsxs(Track, { "$compact": compact, role: "img", "aria-label": t("components.credits_meter.unlimited"), children: [_jsx(FlowFill, {}), compact ? null : _jsx(FlowSheen, {})] }), !compact && (_jsx(SubText, { children: t("components.credits_meter.unlimited_hint") }))] }));
    }
    const credits = deriveCredits(user);
    if (!credits)
        return null;
    const { remainingUsd, quotaUsd, pctLeft, resetAt } = credits;
    const isEmpty = pctLeft <= 0;
    const isLow = pctLeft <= LOW_THRESHOLD;
    const resetIn = formatResetIn(resetAt);
    return (_jsxs(Wrapper, { "$compact": compact, "aria-label": t("components.credits_meter.label"), children: [_jsxs(TopRow, { children: [_jsx(Label, { "$compact": compact, children: t("components.credits_meter.label") }), _jsx(Amount, { "$compact": compact, "$low": isLow, children: compact
                            ? t("components.credits_meter.amount_left", {
                                amount: formatUsd(remainingUsd),
                            })
                            : `${formatUsd(remainingUsd)} / ${formatUsd(quotaUsd)}` })] }), _jsx(Track, { "$compact": compact, role: "progressbar", "aria-valuenow": Math.round(pctLeft), "aria-valuemin": 0, "aria-valuemax": 100, children: _jsx(Fill, { "$pct": pctLeft, "$low": isLow, "$compact": compact }) }), !compact &&
                (isEmpty ? (_jsx(SubText, { "$low": true, children: t("components.credits_meter.depleted") })) : (resetIn && (_jsx(SubText, { children: t("components.credits_meter.resets_in", { time: resetIn }) }))))] }));
};
