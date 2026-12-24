export declare const MainAppOriginProvider: import("react").Provider<string | undefined>;
type MainAppLinkProps = Omit<React.ComponentProps<"a">, "href"> & {
    to: string;
};
export declare const MainAppLink: ({ to, ...props }: MainAppLinkProps) => import("react").JSX.Element;
export {};
