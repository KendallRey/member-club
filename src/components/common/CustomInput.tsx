import FormItem from 'antd/es/form/FormItem'
import Input, { type InputProps } from 'antd/es/input/Input'

type CustomInputProps = {
  errorText?: string;
  label: string;
} & InputProps

const CustomInput = ({
  label,
  errorText,
  ...props
}: CustomInputProps) => {
  return (
    <FormItem
      label={label}
      layout="vertical"
      help={errorText}
      validateStatus={!!errorText ? "error": undefined}>
      <Input  {...props} status={!!errorText ? "error": undefined} />
    </FormItem>
  )
}

export { CustomInput }