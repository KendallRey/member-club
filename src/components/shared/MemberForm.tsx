import { useMemberFormStore } from '../../store/member-form'
import { CustomInput } from '../common/CustomInput'

type MemberFormProps = {
  isAdmin?: boolean
}

const MemberForm = ({
  isAdmin,
}: MemberFormProps) => {

  const { form, error,  onChange } = useMemberFormStore()

  return (
      <>
      <CustomInput
        label="Name"
        name="name"
        value={form.name}
        onChange={onChange}
        errorText={error?.name}
      />
      <CustomInput
        label="Birth Date"
        name="birth_date"
        type='date'
        value={form.birth_date}
        onChange={onChange}
        errorText={error?.birth_date}
      />
      <CustomInput
        label="Email Address"
        name="email"
        value={form.email}
        onChange={onChange}
        errorText={error?.email}
      />
      <CustomInput
        label="Contact Address"
        name="contact_no"
        value={form.contact_no}
        onChange={onChange}
        errorText={error?.contact_no}
      />
      {isAdmin &&
        <CustomInput
          label="Temporary Password"
          name="temp_password"
          value={form.temp_password}
          onChange={onChange}
          errorText={error?.temp_password}
          />
      }
      </>
  )
}

export default MemberForm