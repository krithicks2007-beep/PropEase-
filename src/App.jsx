import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import OwnerLayout from './routes/OwnerLayout.jsx'
import TenantLayout from './routes/TenantLayout.jsx'

import LoginScreen from './screens/login/LoginScreen.jsx'

import OwnerDashboard from './screens/owner/OwnerDashboard.jsx'
import OwnerProperties from './screens/owner/OwnerProperties.jsx'
import OwnerBookings from './screens/owner/OwnerBookings.jsx'
import OwnerMaintenance from './screens/owner/OwnerMaintenance.jsx'
import OwnerRentPredictor from './screens/owner/OwnerRentPredictor.jsx'
import OwnerPayments from './screens/owner/OwnerPayments.jsx'
import OwnerSupport from './screens/owner/OwnerSupport.jsx'

import TenantDashboard from './screens/tenant/TenantDashboard.jsx'
import TenantBookings from './screens/tenant/TenantBookings.jsx'
import TenantMaintenance from './screens/tenant/TenantMaintenance.jsx'
import TenantPayments from './screens/tenant/TenantPayments.jsx'
import TenantChat from './screens/tenant/TenantChat.jsx'
import TenantSupport from './screens/tenant/TenantSupport.jsx'

function RootRedirect() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={user.role === 'owner' ? '/owner' : '/tenant'} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/login" element={<LoginScreen />} />

      <Route
        path="/owner"
        element={
          <ProtectedRoute role="owner">
            <OwnerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<OwnerDashboard />} />
        <Route path="properties" element={<OwnerProperties />} />
        <Route path="bookings" element={<OwnerBookings />} />
        <Route path="maintenance" element={<OwnerMaintenance />} />
        <Route path="rent-predictor" element={<OwnerRentPredictor />} />
        <Route path="payments" element={<OwnerPayments />} />
        <Route path="support" element={<OwnerSupport />} />
      </Route>

      <Route
        path="/tenant"
        element={
          <ProtectedRoute role="tenant">
            <TenantLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<TenantDashboard />} />
        <Route path="bookings" element={<TenantBookings />} />
        <Route path="maintenance" element={<TenantMaintenance />} />
        <Route path="payments" element={<TenantPayments />} />
        <Route path="lease-chat" element={<TenantChat />} />
        <Route path="support" element={<TenantSupport />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
