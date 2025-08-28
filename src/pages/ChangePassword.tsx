import { Button, notification } from "antd"
import { CustomInput } from "../components/common/CustomInput"
import { useContext, useState } from "react"
import { changePasswordMember } from "../api/member"
import { Navigate, useNavigate } from "react-router"
import { SessionContext } from "../context/session-context"

const ChangePasswordPage = () => {
  
  const navigate = useNavigate();

  const { user, signIn } = useContext(SessionContext);

  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('test', user)
    if(!user?.id) return;
    const { data, error } = changePasswordMember(user?.id, password);
    if(error?.message) {
      notification.error({
        message: error.message
      })
      return;
    }
    if(data) {
      notification.success({
        message: `Welcome ${data.name}!`
      })
      signIn(data)
      navigate('/member/profile')
    }
  }

  return (
    <div className="flex flex-col gap-12">
      <h1>Change Password</h1>
      <form onSubmit={handleSubmit} className="mx-auto">
        <CustomInput
          value={password}
          type="password"
          label="Password"
          name="email"
          onChange={(e)=>setPassword(e.target.value)}
          required/>
        <button type="submit">Change Password</button>
      </form>
    </div>
  )
}

export default ChangePasswordPage