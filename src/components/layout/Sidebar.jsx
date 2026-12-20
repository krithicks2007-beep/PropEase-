import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import cx from '../../lib/cx.js'
import Icon from '../ui/Icon.jsx'
import UpgradeCard from './UpgradeCard.jsx'
import './Sidebar.css'

export default function Sidebar({ items, mobileOpen = false, onCloseMobile }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    onCloseMobile?.()
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <>
      <div
        className={cx('sidebar-backdrop', mobileOpen && 'is-open')}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside className={cx('sidebar', mobileOpen && 'is-open')}>
        <div className="sidebar__brand">
          <span className="brand-mark" aria-hidden="true">
            <Icon name="pin" size={19} strokeWidth={1.9} />
          </span>
          <span className="brand-name">PropEase</span>
          <button
            type="button"
            className="sidebar__close"
            onClick={onCloseMobile}
            aria-label="Close navigation"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <nav className="sidebar__nav" aria-label="Main navigation">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              title={item.label}
              onClick={onCloseMobile}
              className={({ isActive }) => cx('nav-item', isActive && 'is-active')}
            >
              <span className="nav-icon" aria-hidden="true">
                <Icon name={item.icon} size={18} />
              </span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}

          <button
            type="button"
            className="nav-item nav-item--logout"
            title="Log out"
            onClick={handleLogout}
          >
            <span className="nav-icon" aria-hidden="true">
              <Icon name="logout" size={18} />
            </span>
            <span className="nav-label">Log out</span>
          </button>
        </nav>

        <div className="sidebar__foot">
          <UpgradeCard role={user?.role || 'tenant'} />
        </div>
      </aside>
    </>
  )
}
