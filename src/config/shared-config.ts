import { z } from "zod";

const workerFactorySchema = z.custom<() => Worker>(
  (value) => typeof value === "function",
);

const sharedConfigSchema = z.object({
  apiUrl: z.url().default("http://localhost:8080"),
  socketUrl: z.url().default("ws://localhost:8080"),
  clientVersion: z.string().min(1).default("unknown"),
  environment: z
    .enum(["production", "stage", "development"])
    .default("development"),
  createImageEncodeWorker: workerFactorySchema.optional(),
});

export type SharedConfigInput = z.input<typeof sharedConfigSchema>;
export type SharedConfig = z.output<typeof sharedConfigSchema>;
export type SharedEnvironment = SharedConfig["environment"];

let current: SharedConfig = sharedConfigSchema.parse({});

export const configureShared = (input: SharedConfigInput) => {
  current = sharedConfigSchema.parse(input);
};

export const getSharedConfig = (): SharedConfig => current;
