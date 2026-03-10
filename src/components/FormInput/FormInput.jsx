import './FormInput.css'

export default function FormInput({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
}) {
  return (
    <div className="form-input">
      <label className="form-input__label">
        {label}
        {required && <span className="form-input__asterisk">*</span>}
      </label>
      <input
        type={type}
        className="form-input__input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  )
}
