import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { UserProvider } from './context/UserContext'
import WelcomeCard from './components/WelcomeCard/WelcomeCard'
import LoginForm from './components/LoginForm/LoginForm'
import CreateAccountForm from './components/CreateAccountForm/CreateAccountForm'
import AccountSettings from './components/AccountSettings/AccountSettings'

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WelcomeCard />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/create-account" element={<CreateAccountForm />} />
          <Route path="/account-settings" element={<AccountSettings />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  )
}
