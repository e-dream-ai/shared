declare const DesktopPresenceContext: import("react").Context<boolean>;
/**
 * Create provider component
 * @param inactivityTimeout ms timeout
 */
export declare const DesktopPresenceProvider: ({ children, inactivityTimeout, }: {
    children: React.ReactNode;
    inactivityTimeout?: number;
}) => import("react").JSX.Element;
export default DesktopPresenceContext;
