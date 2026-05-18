import './Input.css'

const Input = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  min,
  max,
  className = '',
}) => {
  return (
    <div className={`input-field ${className}`}>
      {label && (
        <label className="input-field__label" htmlFor={name}>
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        className="input-field__input"
      />
    </div>
  )
}

export default Input
