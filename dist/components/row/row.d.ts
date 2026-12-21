import type { SpaceProps, WidthProps, FlexboxProps, DisplayProps, GridProps } from "styled-system";
type ColumnProps = SpaceProps & WidthProps & FlexboxProps;
type RowProps = {
    separator?: boolean;
} & ColumnProps & DisplayProps & GridProps;
export declare const Row: import("styled-components/dist/types").IStyledComponentBase<"web", import("styled-components/dist/types").Merged<Omit<import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "style"> & {
    style?: import("react").CSSProperties | import("styled-components/dist/types").CSSPropertiesWithVars | undefined;
}, RowProps>> & string;
export declare const Column: import("styled-components/dist/types").IStyledComponentBase<"web", import("styled-components/dist/types").Merged<Omit<import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "style"> & {
    style?: import("react").CSSProperties | import("styled-components/dist/types").CSSPropertiesWithVars | undefined;
}, ColumnProps>> & string;
export {};
