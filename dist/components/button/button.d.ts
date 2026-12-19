import type React from "react";
import type { SpaceProps, TypographyProps } from "styled-system";
import type { Sizes } from "../../types/sizes.types.js";
import type { TextTransform, Types } from "../../types/style-types.types.js";
type ButtonProps = React.ComponentProps<"button"> & {
    children?: React.ReactNode;
    isLoading?: boolean;
    size?: Sizes;
    before?: React.ReactNode;
    after?: React.ReactNode;
    buttonType?: Types;
    transparent?: boolean;
    textTransform?: TextTransform;
} & SpaceProps & TypographyProps;
export declare const Button: ({ children, before, after, isLoading, disabled, size, buttonType, transparent, ...props }: ButtonProps) => React.JSX.Element;
export {};
