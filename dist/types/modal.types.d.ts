import type { VoidFunctionType } from "./function.types.js";
import type { Types } from "./style-types.types.js";
export type ConfirmModalTypes = {
    isOpen?: boolean;
    isConfirming?: boolean;
    title?: string;
    onConfirm?: VoidFunctionType;
    confirmText?: string;
    confirmButtonType?: Types;
    confirmDisabled?: boolean;
    onCancel?: VoidFunctionType;
    cancelText?: string;
    text?: React.ReactNode;
};
