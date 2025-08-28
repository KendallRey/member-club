import z, { string } from "zod";
import { stringOptional, stringRequired } from "./base";

// #region MemberSchema
export const MemberSchema = z.object({
  id: string(),
  name: string(),
  birth_date: string(),
  email: string(),
  contact_no: string(),
  password: stringOptional,
  temp_password: stringOptional,
  // date_registered: string(),
})
export type MemberSchemaType = z.infer<typeof MemberSchema>;
// #endregion

// #region MemberFormSchema
export const MemberFormSchema = z.object({
  name: stringRequired,
  birth_date: stringRequired,
  email: stringRequired,
  contact_no: stringRequired,
  temp_password: stringRequired,
  password: stringOptional,
  // date_registered: string(),
})
export type MemberFormSchemaType = z.infer<typeof MemberFormSchema>;
// #endregion

export const MemberFormUpdateSchema = MemberFormSchema.omit({
  temp_password: true
})