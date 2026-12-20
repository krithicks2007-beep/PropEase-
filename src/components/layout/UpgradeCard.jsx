import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button.jsx'
import CatArt from './CatArt.jsx'
import './UpgradeCard.css'

export default function UpgradeCard({ role = 'owner' }) {
  const navigate = useNavigate()
  const isTenant = role === 'tenant'

  return (
    <div className="upgrade-card">
      <CatArt />
      <h3>{isTenant ? 'Ask your lease!' : 'Upgrade now!'}</h3>
      <p>
        {isTenant
          ? 'Get instant answers about your tenancy, any time of day.'
          : 'And get full access to all features of the platform!'}
      </p>
      <Button
        variant="yellow"
        size="sm"
        pill
        className="upgrade-card__cta"
        onClick={() => navigate(isTenant ? '/tenant/lease-chat' : '/owner/rent-predictor')}
      >
        {isTenant ? 'Open chat' : 'Upgrade'}
      </Button>
    </div>
  )
}
