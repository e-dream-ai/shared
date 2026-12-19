import type { User } from "../types/auth.types.js";
type TelemetryOptions = {
    bugsnagApiKey: string;
    gaMeasurementId: string;
    gtmId: string;
    appType?: string;
};
export declare const startTelemetry: ({ bugsnagApiKey, gaMeasurementId, gtmId, appType, }: TelemetryOptions) => import("@bugsnag/plugin-react").BugsnagErrorBoundary;
export declare const identifyUser: (user: User) => void;
export declare const trackPageview: () => void;
export {};
