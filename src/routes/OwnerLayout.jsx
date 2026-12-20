import { Outlet } from 'react-router-dom'
import AppFrame from '../components/layout/AppFrame.jsx'

const nav = [
  { label: 'Home', to: '/owner', icon: 'home', end: true },
  { label: 'Properties', to: '/owner/properties', icon: 'building' },
  { label: 'Bookings', to: '/owner/bookings', icon: 'calendar' },
  { label: 'Maintenance', to: '/owner/maintenance', icon: 'wrench' },
  { label: 'Rate plans', to: '/owner/rent-predictor', icon: 'chart' },
  { label: 'Payments', to: '/owner/payments', icon: 'card' },
  { label: 'Support', to: '/owner/support', icon: 'support' },
]

const bottomNav = [
  { label: 'Home', to: '/owner', icon: 'home', end: true },
  { label: 'Payments', to: '/owner/payments', icon: 'card' },
  { label: 'Maintenance', to: '/owner/maintenance', icon: 'wrench' },
]

export default function OwnerLayout() {
  return (
    <AppFrame nav={nav} bottomNav={bottomNav}>
      <Outlet />
    </AppFrame>
  )
}
