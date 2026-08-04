import './style.css'

const Card = ({ children, darkOnHover = false, center = false, className = '' }) => {
  const cls = [
    'card',
    darkOnHover ? 'card--dark-on-hover' : '',
    center ? 'card--center' : '',
    className,
  ].join(' ').trim()

  return <div className={cls}>{children}</div>
}

export default Card
