import { useUser } from '../../context/UserContext'
import './AccountSettings.css'

function getInitials(fullName, email) {
  if (fullName && fullName.trim()) {
    const parts = fullName.trim().split(/\s+/)
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    }
    return fullName.slice(0, 2).toUpperCase()
  }
  if (email && email.trim()) {
    return email.slice(0, 2).toUpperCase()
  }
  return 'KO'
}

export default function AccountSettings() {
  const { user } = useUser()
  const fullName = user?.fullName || (user?.email ? user.email.split('@')[0] : 'koushik')
  const email = user?.email || 'koushik@gmail.com'
  const description = 'Your account has been created successfully. You can now access all features.'

  return (
    <div className="page-center">
      <div className="account-settings-card">
        <h2 className="account-settings__title">Account Settings</h2>
        <div className="account-settings__divider" />
        <div className="account-settings__profile">
          <div className="account-settings__avatar-wrapper">
            <div className="account-settings__avatar">
              <span className="account-settings__avatar-initials">
                {getInitials(fullName, email)}
              </span>
            </div>
          </div>
          <div className="account-settings__info">
            <h3 className="account-settings__name">{fullName}</h3>
            <p className="account-settings__email">{email}</p>
          </div>
        </div>
        <p className="account-settings__description">
          {description}
        </p>
        <div className="account-settings__divider" />
      </div>
    </div>
  )
}
