import z from "zod";

export const stringRequired = z.string("This field is required").min(3, { error: "This field is required"});
export const stringOptional = z.string().nullable().optional();