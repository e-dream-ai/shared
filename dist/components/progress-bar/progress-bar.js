import { jsx as _jsx } from "react/jsx-runtime";
import RamonakProgressBar from "@ramonak/react-progress-bar";
import styled, { useTheme } from "styled-components";
import { cjsDefault } from "../../utils/cjs-default.util.js";
const StyledProgressBar = styled(cjsDefault(RamonakProgressBar)) `
  width: 100%;
`;
const ProgressBar = (props) => {
    const theme = useTheme();
    return (_jsx(StyledProgressBar, { bgColor: theme.colorPrimary, baseBgColor: theme.inputBackgroundColor, ...props }));
};
export default ProgressBar;
