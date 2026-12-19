import type { Sizes } from "../../types/sizes.types.js";
type ModalProps = {
    isOpen?: boolean;
    title: string;
    size?: Sizes;
    children?: React.ReactNode;
    hideModal?: () => void;
};
export declare const Modal: React.FC<ModalProps>;
export {};
