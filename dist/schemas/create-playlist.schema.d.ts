import { z } from "zod";
export declare const CreatePlaylistSchema: z.ZodObject<{
    name: z.ZodString;
    nsfw: z.ZodOptional<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    ccbyLicense: z.ZodOptional<z.ZodBoolean>;
    description: z.ZodOptional<z.ZodString>;
    sourceUrl: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type CreatePlaylistFormValues = z.infer<typeof CreatePlaylistSchema>;
export type CreatePlaylistRequestValues = CreatePlaylistFormValues & {
    prompt?: Record<string, unknown> | string;
};
export default CreatePlaylistSchema;
