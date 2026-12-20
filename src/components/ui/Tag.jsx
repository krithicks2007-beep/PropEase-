import cx from '../../lib/cx.js'
import './Tag.css'

export default function Tag({ tone = 'cat', className = '', children }) {
  return <span className={cx('tag', `tag--${tone}`, className)}>{children}</span>
}

export function severityTone(severity = '') {
  const key = String(severity).toLowerCase()
  if (key === 'high' || key === 'emergency') return 'high'
  if (key === 'medium') return 'med'
  return 'low'
}
