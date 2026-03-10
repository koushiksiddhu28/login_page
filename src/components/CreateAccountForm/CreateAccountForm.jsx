import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../../context/UserContext'
import FormInput from '../FormInput/FormInput'
import RadioGroup from '../RadioGroup/RadioGroup'
import Button from '../Button/Button'
import './CreateAccountForm.css'

export default function CreateAccountForm() {
  const navigate = useNavigate()
  const { handleAccountCreated } = useUser()
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'yes',
  })

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    handleAccountCreated({
      fullName: formData.fullName,
      email: formData.email,
      companyName: formData.companyName,
    })
    navigate('/account-settings')
  }

  return (
    <div className="page-center">
      <div className="create-account-card">
        <div className="create-account__header">
          <h1 className="create-account__title">
            Create your <span className="create-account__badge">1</span> PopX account
          </h1>
        </div>
        <form onSubmit={handleSubmit} className="create-account-form">
          <FormInput
            label="Full Name"
            placeholder="koushik"
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            required
          />
          <FormInput
            label="Phone number"
            type="tel"
            placeholder="Enter phone number"
            value={formData.phoneNumber}
            onChange={(e) => handleChange('phoneNumber', e.target.value)}
            required
          />
          <FormInput
            label="Email address"
            type="email"
            placeholder="koushik@gmail.com"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            required
          />
          <FormInput
            label="Password"
            type="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            required
          />
          <FormInput
            label="Company name"
            placeholder="educase"
            value={formData.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
          />
          <RadioGroup
            label="Are you an Agency?"
            name="isAgency"
            options={[
              { value: 'yes', label: 'Yes' },
              { value: 'no', label: 'No' },
            ]}
            value={formData.isAgency}
            onChange={(value) => handleChange('isAgency', value)}
          />
          <Button type="submit" variant="primary">
            Create Account
          </Button>
        </form>
      </div>
    </div>
  )
}
