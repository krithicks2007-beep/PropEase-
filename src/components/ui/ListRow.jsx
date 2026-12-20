import cx from '../../lib/cx.js'
import Avatar from './Avatar.jsx'
import Icon from './Icon.jsx'
import Pill from './Pill.jsx'
import './ListRow.css'

export default function ListRow({ item, onMore }) {
  return (
    <div className="list-row">
      <span className={cx('list-row__thumb', `thumb--${item.tone || 'mint'}`)} aria-hidden="true">
        {item.emoji}
      </span>

      <div className="list-row__info">
        <div className="list-row__name">{item.title}</div>
        <div className="list-row__sub">{item.sub}</div>
      </div>

      <Avatar
        initials={item.initials}
        size={28}
        tone={item.tone === 'blue' ? 'blue' : item.tone === 'pink' ? 'pink' : 'mint'}
        className="list-row__avatar"
      />

      <Pill tone={item.statusTone || 'mint'}>{item.status}</Pill>

      <div className="list-row__amount">{item.amount}</div>
      <div className="list-row__meta">{item.meta}</div>

      <button
        type="button"
        className="list-row__more"
        aria-label={`More options for ${item.title}`}
        onClick={() => onMore?.(item)}
      >
        <Icon name="dots" size={16} />
      </button>
    </div>
  )
}
