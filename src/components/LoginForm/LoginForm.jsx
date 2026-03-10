import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import InputField from '../InputField/InputField'
import Button from '../Button/Button'
import './LoginForm.css'

export default function LoginForm() {
  const navigate = useNavigate()
  const { handleLogin } = useUser()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    handleLogin(email)
    navigate('/account-settings')
  }

  return (
    <div className="page-center">
      <div className="login-form-card">
        <div className="login-form__header">
          <h1 className="login-form__title">Signin to your PopX account</h1>
          <p className="login-form__description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <InputField
            label="Email Address"
            type="email"
            placeholder="koushik@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <InputField
            label="Password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" variant="disabled">
            Login
          </Button>
        </form>
      </div>
    </div>
  )
}
