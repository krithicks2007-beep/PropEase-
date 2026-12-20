import { NavLink } from 'react-router-dom'
import cx from '../../lib/cx.js'
import Icon from '../ui/Icon.jsx'
import './MobileBottomNav.css'

export default function MobileBottomNav({ items = [] }) {
  if (!items.length) return null

  return (
    <nav className="mobile-bottom-nav" aria-label="Quick navigation">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) => cx('mobile-bottom-nav__item', isActive && 'is-active')}
        >
          <span className="mobile-bottom-nav__icon" aria-hidden="true">
            <Icon name={item.icon} size={18} />
          </span>
          <span className="mobile-bottom-nav__label">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
