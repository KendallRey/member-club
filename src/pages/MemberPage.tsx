import { useEffect, useState } from 'react'
import { Button, notification, Table } from 'antd'
import { type MemberSchemaType, type MemberFormSchemaType, MemberFormSchema} from '../schema/member'
import { validateZod } from '../schema/utils'
import { useMemberFormStore } from '../store/member-form'
import { fetchMembers, registerMember } from '../api/member'
import MemberRegisterModal from '../components/shared/MemberRegisterModal'

const MemberPage = () => {

  const { form, setErrors, reset } = useMemberFormStore()

  const [refetch, setRefetch] = useState(false);

  const [members, setMembers] = useState<MemberSchemaType[]>([])

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Birth Date',
      dataIndex: 'birth_date',
      key: 'birth_date',
    },
    {
      title: 'Birth Date',
      dataIndex: 'birth_date',
      key: 'birth_date',
    },
    {
      title: 'Contact No',
      dataIndex: 'contact_no',
      key: 'contact_no',
    },
    {
      title: 'Date Registered',
      dataIndex: 'date_registered',
      key: 'date_registered',
    },
  ];

  // #region loadMembers
  useEffect(() => {
    const loadMembers = () => {
      const data = fetchMembers()
      setMembers(data)
    }
    loadMembers()
  },[refetch])
  // #endregion

  // #region onRegisterMember
  const [openRegister, setOpenRegister] = useState(false)
  const onRegisterMember = () => {
    const [payload, formError ]= validateZod<MemberFormSchemaType>(form, MemberFormSchema)

    if(formError) {
      setErrors?.(formError)
      return
    }
    const { error } = registerMember(payload)
    if(error){
      return
    }
    notification.success({
      message: "Member Registered!"
    })
    reset?.()
    setOpenRegister(false)
    setRefetch(prev => !prev)
  }
  // #endregion

  return (
    <div className='flex flex-col gap-4'>
      <Button onClick={()=> setOpenRegister(true)}
        variant='solid'
        color='green'>
        Register
      </Button>
      <Table
        columns={columns}
        dataSource={members}/>

      <MemberRegisterModal
        isAdmin={true}
        open={openRegister}
        onClose={() => {
          setOpenRegister(false)
          reset?.()
        }}
        onConfirm={onRegisterMember}/>

    </div>
  )
}

export default MemberPage