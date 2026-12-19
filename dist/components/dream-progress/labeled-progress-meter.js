import { jsx as _jsx } from "react/jsx-runtime";
import { ProgressMeter } from "./dream-progress.styled.js";
export const LabeledProgressMeter = ({ label, percent, height }) => (_jsx("div", { role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": percent, children: _jsx("div", { "aria-hidden": "true", children: _jsx(ProgressMeter, { completed: percent, height: height, borderRadius: "4px", isLabelVisible: false }) }) }));
