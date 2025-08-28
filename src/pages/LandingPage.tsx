import { notification } from "antd"
import { CustomInput } from "../components/common/CustomInput"
import { useContext, useState } from "react"
import { loginMember } from "../api/member"
import { useNavigate } from "react-router"
import { SessionContext } from "../context/session-context"

const TEMP_ADMIN = {
  id: 'admin',
  email: 'admin',
  password: 'admin'
}

const LandingPage = () => {

  const { signIn }  = useContext(SessionContext)
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "", password: ""
  })

  const handleOnChange = (e: RCE) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { email, password } = loginData
    if (email == TEMP_ADMIN.email && password == TEMP_ADMIN.password) {
      signIn(TEMP_ADMIN)
      notification.success({
        message: "Welcome Admin"
      })
      navigate('/auth/member')
      return
    }
    const { data, error, changePassFirst } = loginMember(email, password);
    if(error?.message || !data) {
      notification.error({
        message: error.message
      })
      return;
    }
    signIn(data)  
    if(data && changePassFirst) {
      notification.success({
        message: "Please Change your Password"
      })
      navigate('/change-password')
      return;
    }
    if(data) {
      notification.success({
        message: `Welcome ${data.name}!`
      })
      navigate('/member/profile')
    }
  }

  return (
    <div className="flex flex-col gap-12">
      <h1 className="text-2xl font-bold">Login</h1>
      <form onSubmit={handleSubmit} className="mx-auto">
        <CustomInput
          value={loginData.email}
          name="email"
          onChange={handleOnChange}
          required
          label="Email" />
        <CustomInput
          value={loginData.password}
          name="password"
          onChange={handleOnChange}
          required
          type="password"
          label="Password" />
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default LandingPage