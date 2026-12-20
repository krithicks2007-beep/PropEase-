import cx from '../../lib/cx.js'
import './Avatar.css'

export default function Avatar({ initials = 'PE', size = 32, tone = 'mint', src, alt = '', className = '' }) {
  const style = { width: size, height: size, fontSize: Math.max(9, Math.round(size * 0.34)) }

  if (src) {
    return <img src={src} alt={alt} className={cx('avatar', className)} style={style} />
  }

  return (
    <span className={cx('avatar', `avatar--${tone}`, className)} style={style} aria-hidden="true">
      {initials}
    </span>
  )
}
