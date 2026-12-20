import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import MobileBottomNav from './MobileBottomNav.jsx'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
import './AppFrame.css'

export default function AppFrame({ nav, bottomNav, children }) {
  const { pathname } = useLocation()
  const scrollRef = useRef(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  /* Each screen owns its own scroll position. Resetting here means you can
     never scroll one dashboard into another — the shell is a fixed viewport. */
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    setMobileNavOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileNavOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileNavOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileNavOpen])

  return (
    <div className="app-viewport">
      <span className="app-viewport__line" aria-hidden="true" />
      <div className="app-frame">
        <Sidebar
          items={nav}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />
        <section className="app-panel">
          <Topbar
            mobileNavOpen={mobileNavOpen}
            onOpenMobileNav={() => setMobileNavOpen(true)}
          />
          <div className="page-scroll" ref={scrollRef}>
            {children}
          </div>
          <MobileBottomNav items={bottomNav} />
        </section>
      </div>
    </div>
  )
}
