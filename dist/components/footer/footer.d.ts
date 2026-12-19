type FooterProps = {
    /** The app's repo, whose commits the version links to. */
    repo: "frontend" | "studio";
    commit: string;
    branch: string;
    buildDate: string;
};
export declare const Footer: ({ repo, commit, branch, buildDate }: FooterProps) => import("react").JSX.Element;
export {};
