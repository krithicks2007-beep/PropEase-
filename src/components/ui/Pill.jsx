import cx from '../../lib/cx.js'
import './Pill.css'

export default function Pill({ tone = 'mint', dot = false, className = '', children }) {
  return (
    <span className={cx('pill', `pill--${tone}`, className)}>
      {dot ? <span className="pill__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  )
}
