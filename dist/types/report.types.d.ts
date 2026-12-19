import type { User } from "./auth.types.js";
import type { Dream } from "./dream.types.js";
export type ReportType = {
    id: number;
    description: string;
    created_at: string;
    updated_at: string;
};
export type Report = {
    id: number;
    uuid: string;
    type: ReportType;
    dream: Dream;
    reportedBy?: User;
    processed: string;
    comments: string;
    link: string;
    processedBy?: User;
    reportedAt: string;
    processedAt: string;
    created_at: string;
    updated_at: string;
};
