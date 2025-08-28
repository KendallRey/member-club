type StoreForm<T extends Record<string, unknown>> = {
  form: Partial<T>
  error?: Record<string, string | undefined>
}

type StoreActions<T = unknown> = {
 onChange: (e: RCE) => void
 setErrors?: (err: Record<string, string | undefined>) => void
reset?: () => void
setForm?: (form: Partial<T>) => void;
}
