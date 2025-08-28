import './App.css'
import { Route, Routes } from 'react-router'
import LandingPage from './pages/LandingPage'
import AdminLayout from './layout/AdminLayout'
import MemberPage from './pages/MemberPage'
import ChangePasswordPage from './pages/ChangePassword'
import '@ant-design/v5-patch-for-react-19';
import MemberLayout from './layout/MemberLayout'
import ProfilePage from './pages/ProfilePage'

function App() {
  return (
    <Routes>
      <Route index element={<LandingPage/>} />

      <Route path='change-password' element={<ChangePasswordPage/>}/>

      <Route path='auth' element={<AdminLayout/>}>
        <Route path='member' element={<MemberPage/>}/>
      </Route>
      <Route path='member' element={<MemberLayout/>}>
        <Route path='profile' element={<ProfilePage/>}/>
      </Route>
    </Routes>
  )
}

export default App
