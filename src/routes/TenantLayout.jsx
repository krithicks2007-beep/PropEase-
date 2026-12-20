import { Outlet } from 'react-router-dom'
import AppFrame from '../components/layout/AppFrame.jsx'

const nav = [
  { label: 'Home', to: '/tenant', icon: 'home', end: true },
  { label: 'My bookings', to: '/tenant/bookings', icon: 'calendar' },
  { label: 'Maintenance', to: '/tenant/maintenance', icon: 'wrench' },
  { label: 'Payments', to: '/tenant/payments', icon: 'card' },
  { label: 'Lease chat', to: '/tenant/lease-chat', icon: 'chat' },
  { label: 'Support', to: '/tenant/support', icon: 'support' },
]

const bottomNav = [
  { label: 'Home', to: '/tenant', icon: 'home', end: true },
  { label: 'Maintenance', to: '/tenant/maintenance', icon: 'wrench' },
  { label: 'Lease chat', to: '/tenant/lease-chat', icon: 'chat' },
]

export default function TenantLayout() {
  return (
    <AppFrame nav={nav} bottomNav={bottomNav}>
      <Outlet />
    </AppFrame>
  )
}
