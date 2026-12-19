import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { PlaylistSummary, ProgressLabel, PlaylistProgressOverlayContainer, } from "./dream-progress.styled.js";
import { LabeledProgressMeter } from "./labeled-progress-meter.js";
const COMPLETION_VISIBLE_MS = 10_000;
export function PlaylistProgressOverlay({ progress, }) {
    if (!progress?.remaining)
        return null;
    return (_jsx(PlaylistProgressOverlayContainer, { children: _jsx(PlaylistProgress, { progress: progress }) }));
}
export function PlaylistProgress({ progress, }) {
    const { t } = useTranslation();
    const remaining = progress?.remaining ?? 0;
    const [previousRemaining, setPreviousRemaining] = useState(remaining);
    const [justCompleted, setJustCompleted] = useState(false);
    if (remaining !== previousRemaining) {
        setPreviousRemaining(remaining);
        setJustCompleted(remaining === 0 && previousRemaining > 0);
    }
    useEffect(() => {
        if (!justCompleted)
            return;
        const timer = setTimeout(() => setJustCompleted(false), COMPLETION_VISIBLE_MS);
        return () => clearTimeout(timer);
    }, [justCompleted]);
    if (!progress?.total)
        return null;
    if (remaining === 0 && !justCompleted)
        return null;
    const percent = Math.round((progress.completed / progress.total) * 100);
    const label = t("components.dream_progress.completed_count", {
        completed: progress.completed,
        total: progress.total,
    });
    const counts = [
        ["rendering", progress.rendering],
        ["ingesting", progress.ingesting],
        ["queued", progress.queued],
        ["failed", progress.failed],
        ["idle", progress.idle],
    ];
    return (_jsxs(PlaylistSummary, { "aria-label": t("components.dream_progress.playlist"), children: [_jsxs(ProgressLabel, { children: [_jsx("strong", { children: label }), _jsx("span", { children: t("components.dream_progress.remaining", {
                            count: progress.remaining,
                        }) })] }), _jsx(LabeledProgressMeter, { label: label, percent: percent, height: "8px" }), _jsx("span", { children: counts
                    .filter(([, count]) => count > 0)
                    .map(([status, count]) => t(`components.dream_progress.count_${status}`, { count }))
                    .join(" • ") })] }));
}
