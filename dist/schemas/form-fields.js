import { z } from "zod";
export const requiredString = (message) => z.string(message).min(1, message);
export const nameField = requiredString("name is a required field");
export const descriptionField = z
    .string()
    .max(4000, "Description must be at most 4000 characters")
    .optional();
export const parseNumericInput = (value) => {
    if (typeof value !== "string")
        return value;
    const compact = value.replace(/\s/g, "");
    return compact === "" ? NaN : Number(compact);
};
export const numericInput = (target) => z.preprocess(parseNumericInput, target);
export const featureRankField = numericInput(z
    .number("Feature rank must be a number")
    .int("Feature rank must be a whole number")).optional();
export const selectOption = (value) => z
    .object({ label: z.string().optional(), value: value.optional() })
    .optional();
export const requiredSelectOption = (value, message) => z.object({ label: z.string(message), value }, message);
export const playlistOptionField = requiredSelectOption(z.uuid("playlist.value must be a valid UUID"), "Playlist is required.");
export const videoUploadFields = {
    description: descriptionField,
    sourceUrl: z.string().optional(),
    nsfw: z.boolean().default(false),
    hidden: z.boolean().optional(),
    ccbyLicense: z.boolean("ccbyLicense is a required field"),
};
export const unvalidated = () => z.custom().optional();
