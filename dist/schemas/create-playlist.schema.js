import { z } from "zod";
import { descriptionField, nameField } from "./form-fields.js";
export const CreatePlaylistSchema = z.object({
    name: nameField,
    nsfw: z.boolean().optional(),
    hidden: z.boolean().optional(),
    ccbyLicense: z.boolean().optional(),
    description: descriptionField,
    sourceUrl: z.string().optional(),
});
export default CreatePlaylistSchema;
