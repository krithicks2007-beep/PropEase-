import cx from '../../lib/cx.js'
import './StatCard.css'

export default function StatCard({ label, value, meta, icon = null, tone = 'mint', valueColor, className = '' }) {
  return (
    <div className={cx('stat', className)}>
      {icon ? <span className={cx('stat__icon', `stat__icon--${tone}`)}>{icon}</span> : null}
      <span className="stat__label">{label}</span>
      <span className="stat__value" style={valueColor ? { color: valueColor } : undefined}>
        {value}
      </span>
      {meta ? <span className="stat__meta">{meta}</span> : null}
    </div>
  )
}
