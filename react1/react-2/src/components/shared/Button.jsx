import './style.css'
const Button = ({ children, variant = 'solid', className = '', ...otherProps }) => {
  return (
    <button className={`btn btn--${variant} ${className}`} {...otherProps}>
      {children}
    </button>
  )
}

export default Button
