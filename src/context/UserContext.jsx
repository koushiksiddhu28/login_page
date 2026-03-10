import { createContext, useContext, useState } from 'react'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState({
    fullName: 'koushik',
    email: 'koushik@gmail.com',
    companyName: 'educase',
  })

  const updateUser = (data) => {
    setUser((prev) => ({ ...prev, ...data }))
  }

  const handleAccountCreated = (data) => {
    const fullName = (data.fullName || '').trim() || 'koushik'
    const email = (data.email || '').trim() || 'koushik@gmail.com'
    const companyName = (data.companyName || '').trim() || 'educase'
    setUser({ fullName, email, companyName })
  }

  const handleLogin = (email) => {
    const finalEmail = (email || '').trim() || 'koushik@gmail.com'
    setUser((prev) => ({
      ...prev,
      email: finalEmail,
      fullName: prev.fullName || finalEmail.split('@')[0] || 'koushik',
    }))
  }

  return (
    <UserContext.Provider value={{ user, updateUser, handleAccountCreated, handleLogin }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}
