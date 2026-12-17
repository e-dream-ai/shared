import type { User } from "../types/auth.types.js";
export type DerivedCredits = {
    remainingUsd: number;
    quotaUsd: number;
    pctLeft: number;
    resetAt?: string;
};
export declare const deriveCredits: (user?: User) => DerivedCredits | null;
export declare const formatUsd: (value: number) => string;
export declare const formatResetIn: (resetAt?: string) => string | null;
