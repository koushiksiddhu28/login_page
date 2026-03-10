import { useNavigate } from 'react-router-dom'
import Button from '../Button/Button'
import './WelcomeCard.css'

export default function WelcomeCard() {
  const navigate = useNavigate()

  return (
    <div className="page-center">
      <div className="welcome-card">
        <div className="welcome-card__header">
          <h1 className="welcome-card__title">Welcome to PopX</h1>
          <p className="welcome-card__description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>
        <div className="welcome-card__actions">
          <Button variant="primary" onClick={() => navigate('/create-account')}>
            Create account
          </Button>
          <Button variant="secondary" onClick={() => navigate('/login')}>
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  )
}
