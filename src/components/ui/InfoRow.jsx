import cx from '../../lib/cx.js'
import './InfoRow.css'

/* Compact summary row: media (avatar / icon chip), two-line copy, optional value and trailing slot. */
export default function InfoRow({ media, title, sub, value, trail }) {
  return (
    <div className="info-row">
      {media ? <span className="info-row__media">{media}</span> : null}

      <div className="info-row__copy">
        <span className="info-row__title">{title}</span>
        {sub ? <span className="info-row__sub">{sub}</span> : null}
      </div>

      {value ? <span className="info-row__value">{value}</span> : null}
      {trail ? <span className="info-row__trail">{trail}</span> : null}
    </div>
  )
}

/* Pastel icon chip used as the media slot in feed-style rows. */
export function InfoChip({ icon, tone = 'mint' }) {
  return (
    <span className={cx('info-row__chip', `info-row__chip--${tone}`)}>{icon}</span>
  )
}
