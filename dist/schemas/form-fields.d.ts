import { z } from "zod";
export declare const requiredString: (message: string) => z.ZodString;
export declare const nameField: z.ZodString;
export declare const descriptionField: z.ZodOptional<z.ZodString>;
export declare const parseNumericInput: (value: number | string) => number;
export declare const numericInput: <Target extends z.ZodType>(target: Target) => z.ZodPreprocess<Target, string | number>;
export declare const featureRankField: z.ZodOptional<z.ZodPreprocess<z.ZodNumber, string | number>>;
export declare const selectOption: <Value extends z.ZodType>(value: Value) => z.ZodOptional<z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<Value>;
}, z.core.$strip>>;
export declare const requiredSelectOption: <Value extends z.ZodType>(value: Value, message: string) => z.ZodObject<{
    label: z.ZodString;
    value: Value;
}, z.core.$strip>;
export declare const playlistOptionField: z.ZodObject<{
    label: z.ZodString;
    value: z.ZodUUID;
}, z.core.$strip>;
export declare const videoUploadFields: {
    description: z.ZodOptional<z.ZodString>;
    sourceUrl: z.ZodOptional<z.ZodString>;
    nsfw: z.ZodDefault<z.ZodBoolean>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    ccbyLicense: z.ZodBoolean;
};
export declare const unvalidated: <Value>() => z.ZodOptional<z.ZodCustom<Value, Value>>;
