import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import Avatar from '../ui/Avatar.jsx'
import Icon from '../ui/Icon.jsx'
import './Topbar.css'

const OWNER_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Ananya Rajan booking pending',
    meta: 'Green View residency · Today',
    to: '/owner/bookings',
  },
  {
    id: 'n2',
    title: '2 maintenance tickets need approval',
    meta: 'Plumbing & Electrical · High/Medium',
    to: '/owner/maintenance',
  },
  {
    id: 'n3',
    title: 'Late rent alert: Rahul Sharma',
    meta: '3B Sunrise Apartments · Due Jan 5',
    to: '/owner/payments',
  },
]

const TENANT_NOTIFICATIONS = [
  {
    id: 't1',
    title: 'March rent due in 4 days',
    meta: '₹18,000 · Due on the 5th',
    to: '/tenant/payments',
  },
  {
    id: 't2',
    title: 'Plumber visit scheduled',
    meta: '3B Sunrise · Within 24 hours',
    to: '/tenant/maintenance',
  },
]

export default function Topbar({ mobileNavOpen = false, onOpenMobileNav }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [notifOpen, setNotifOpen] = useState(false)
  const [unread, setUnread] = useState(true)
  const bellWrapRef = useRef(null)

  const notifications = user?.role === 'owner' ? OWNER_NOTIFICATIONS : TENANT_NOTIFICATIONS

  useEffect(() => {
    setNotifOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!notifOpen) return undefined
    const onPointerDown = (event) => {
      if (bellWrapRef.current && !bellWrapRef.current.contains(event.target)) {
        setNotifOpen(false)
      }
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setNotifOpen(false)
    }
    window.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [notifOpen])

  const openNotification = (to) => {
    setUnread(false)
    setNotifOpen(false)
    navigate(to)
  }

  return (
    <header className="topbar">
      <div className="topbar__left">
        <button
          type="button"
          className="topbar__menu"
          aria-label="Open navigation menu"
          aria-expanded={mobileNavOpen}
          onClick={onOpenMobileNav}
        >
          <Icon name="menu" size={20} />
        </button>

        <label className="topbar__search">
          <Icon name="search" size={17} />
          <input type="search" placeholder="Search..." aria-label="Search PropEase" />
        </label>
      </div>

      <div className="topbar__right">
        <span className="topbar__name">{user?.name}</span>
        <Avatar initials={user?.initials} size={32} tone={user?.role === 'owner' ? 'mint' : 'blue'} />
        <div className="topbar__notif-wrap" ref={bellWrapRef}>
          <button
            type="button"
            className="topbar__bell"
            aria-label="Notifications"
            aria-expanded={notifOpen}
            onClick={() => setNotifOpen((open) => !open)}
          >
            <Icon name="bell" size={18} />
            {unread ? <span className="topbar__dot" aria-hidden="true" /> : null}
          </button>

          {notifOpen ? (
            <div className="topbar__popover" role="region" aria-label="Notifications">
              <div className="topbar__popover-head">
                <strong>Notifications</strong>
                {unread ? (
                  <button
                    type="button"
                    className="topbar__mark-read"
                    onClick={() => setUnread(false)}
                  >
                    Mark all read
                  </button>
                ) : (
                  <span className="topbar__all-read">All caught up</span>
                )}
              </div>
              <div className="topbar__popover-list">
                {notifications.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="topbar__popover-item"
                    onClick={() => openNotification(item.to)}
                  >
                    <strong>{item.title}</strong>
                    <span>{item.meta}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}
