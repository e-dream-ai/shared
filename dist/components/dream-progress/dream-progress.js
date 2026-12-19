import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useTranslation } from "react-i18next";
import { useDreamProgress } from "../../hooks/useDreamProgress.js";
import { isActiveProgress, } from "../../utils/job-progress.util.js";
import { formatEta } from "../../utils/video.utils.js";
import { IndeterminateTrack, ProgressContent, ProgressLabel, ProgressOverlay, ProgressStage, ProgressPercent, ProgressEta, } from "./dream-progress.styled.js";
import { LabeledProgressMeter } from "./labeled-progress-meter.js";
export function DreamProgress({ progress }) {
    const { t } = useTranslation();
    if (!progress || !isActiveProgress(progress))
        return null;
    const label = t(`components.dream_progress.${progress.stage}`);
    const percent = progress.progress == null ? null : Math.round(progress.progress);
    const eta = progress.countdown_ms;
    return (_jsxs(ProgressContent, { children: [_jsxs(ProgressLabel, { children: [_jsx(ProgressStage, { children: label }), percent !== null && _jsxs(ProgressPercent, { children: [percent, "%"] })] }), percent === null ? (_jsx(IndeterminateTrack, { role: "progressbar", "aria-label": label, children: _jsx("span", {}) })) : (_jsx(LabeledProgressMeter, { label: label, percent: percent, height: "6px" })), eta != null && eta > 0 && (_jsx(ProgressEta, { children: t("components.dream_progress.eta", {
                    time: formatEta(Math.ceil(eta / 1000)),
                }) }))] }));
}
export function DreamCardProgress({ dream }) {
    const progress = useDreamProgress(dream);
    return _jsx(DreamProgress, { progress: progress });
}
export function DreamProgressOverlay({ dream, }) {
    const progress = useDreamProgress(dream);
    if (!isActiveProgress(progress))
        return null;
    return (_jsx(ProgressOverlay, { children: _jsx(DreamProgress, { progress: progress }) }));
}
