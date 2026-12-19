import { z } from "zod";
declare const sharedConfigSchema: z.ZodObject<{
    apiUrl: z.ZodDefault<z.ZodURL>;
    socketUrl: z.ZodDefault<z.ZodURL>;
    clientVersion: z.ZodDefault<z.ZodString>;
    environment: z.ZodDefault<z.ZodEnum<{
        production: "production";
        stage: "stage";
        development: "development";
    }>>;
    createImageEncodeWorker: z.ZodOptional<z.ZodCustom<() => Worker, () => Worker>>;
}, z.core.$strip>;
export type SharedConfigInput = z.input<typeof sharedConfigSchema>;
export type SharedConfig = z.output<typeof sharedConfigSchema>;
export type SharedEnvironment = SharedConfig["environment"];
export declare const configureShared: (input: SharedConfigInput) => void;
export declare const getSharedConfig: () => SharedConfig;
export {};
