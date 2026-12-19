import { type ReactNode } from "react";
type JobProgressProviderProps = {
    children?: ReactNode;
    listQueryKeys?: readonly string[];
};
export declare function JobProgressProvider({ children, listQueryKeys, }: JobProgressProviderProps): import("react").JSX.Element;
export {};
