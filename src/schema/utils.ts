import { z, type ZodObject } from "zod";

type SuccessResponse<T> = [ T, null ]

type ErrorResponse = [ null, Record<string, string | undefined> ]

export const validateZod = <T = unknown>(form: unknown, schema: ZodObject) => {
  const errors: Record<string, string | undefined> = {}
  const result = schema.safeParse(form);
  if(!result.success){
    const _errors = z.treeifyError(result.error)
    Object.keys(_errors.properties ?? {}).forEach((k) => {
      errors[k] = _errors.properties?.[k]?.errors[0]
    })
    return [null, errors] as ErrorResponse
  }
  return [result.data, null] as SuccessResponse<T>
}