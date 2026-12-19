import { z } from "zod";
const workerFactorySchema = z.custom((value) => typeof value === "function");
const sharedConfigSchema = z.object({
    apiUrl: z.url().default("http://localhost:8080"),
    socketUrl: z.url().default("ws://localhost:8080"),
    clientVersion: z.string().min(1).default("unknown"),
    environment: z
        .enum(["production", "stage", "development"])
        .default("development"),
    createImageEncodeWorker: workerFactorySchema.optional(),
});
let current = sharedConfigSchema.parse({});
export const configureShared = (input) => {
    current = sharedConfigSchema.parse(input);
};
export const getSharedConfig = () => current;
