type FooterProps = {
    /** The app's repo, whose commits the version links to. */
    repo: "frontend" | "studio";
    commit: string;
    branch: string;
    /** When the app was built, as an ISO 8601 time in UTC. */
    buildDate: string;
    /** Size of the social icons, where 1 is full size. */
    socialIconScale?: number;
};
export declare const Footer: ({ repo, commit, branch, buildDate, socialIconScale, }: FooterProps) => import("react").JSX.Element;
export {};
