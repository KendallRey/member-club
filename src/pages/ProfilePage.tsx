import { useContext, useEffect } from 'react'
import MemberForm from '../components/shared/MemberForm'
import { SessionContext } from '../context/session-context'
import { fetchMember, updateMember } from '../api/member'
import { useMemberFormStore } from '../store/member-form'
import { Button, notification } from 'antd'
import { validateZod } from '../schema/utils'
import { MemberFormUpdateSchema, type MemberFormSchemaType } from '../schema/member'

const ProfilePage = () => {

  const { user } = useContext(SessionContext);

  const { form, setForm, reset, setErrors } = useMemberFormStore();

  useEffect(() => {
    if(!user) return;
    const loadMember = () => {
      const { data } = fetchMember(user.id)
      if(data)
        setForm?.(data)
    }
    loadMember()

    return () => {
      reset?.()
    }
  },[user])

  
  // #region onUpdateProfile
  const onUpdateProfile = () => {
    if(!user) return;
    const [payload, formError ]= validateZod<MemberFormSchemaType>(form, MemberFormUpdateSchema)

    if(formError) {
      setErrors?.(formError)
      return
    }
    const { data, error } = updateMember(user.id, payload)
    if(error){
      notification.error({
        message: "Profile Update Failed!"
      })
      return
    }
    if(data) {
      
      notification.success({
        message: `Welcome ${data.name}!`
      })
      setForm?.(data)
    }
  }
  // #endregion

  return (
    <div>
      <MemberForm/>
      <Button onClick={onUpdateProfile}>Update Profile</Button>
    </div>
  )
}

export default ProfilePage