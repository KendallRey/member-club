import { Button } from 'antd'
import { useContext } from 'react'
import { Outlet, useNavigate } from 'react-router'
import { SessionContext } from '../context/session-context'

const MemberLayout = () => {

  const navigate = useNavigate()
  const { signOut } = useContext(SessionContext)

  const onLogout = () => {
    signOut()
    navigate('/')
  }

  return (
    <div className='flex flex-col gap-6'>
      <h1 className='text-4xl font-bold'>Member</h1>
      <Outlet/>
      <Button className='!fixed bottom-1 left-1'
        onClick={onLogout} color="danger" variant='solid'>
        Logout
      </Button>
    </div>
  )
}

export default MemberLayout