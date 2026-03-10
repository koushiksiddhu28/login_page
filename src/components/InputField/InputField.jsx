import './InputField.css'

export default function InputField({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
}) {
  return (
    <div className="input-field">
      <label className="input-field__label">{label}</label>
      <input
        type={type}
        className="input-field__input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  )
}
