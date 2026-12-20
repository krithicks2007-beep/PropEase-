import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import './SupportScreen.css'

const faqs = [
  {
    q: 'How do I report a maintenance issue?',
    a: 'Open Maintenance and choose “Report an issue”. Describe the problem in plain language — the AI classifies the category, severity and expected resolution time automatically.',
  },
  {
    q: 'When is rent due?',
    a: 'Rent is due on the 5th of every month. You can review every past payment from the Payments screen.',
  },
  {
    q: 'How does the AI rent predictor work?',
    a: 'Owners enter the location, size and amenities of a unit. The model compares similar listings and returns a fair monthly range with a confidence score.',
  },
  {
    q: 'Who do I contact in an emergency?',
    a: 'For leaks, electrical hazards or security issues, call the support line below first, then log a ticket so the owner has a written record.',
  },
]

export default function SupportScreen({ role = 'tenant' }) {
  const navigate = useNavigate()
  const isOwner = role === 'owner'

  const openAssistant = () => {
    if (isOwner) {
      window.location.href = 'mailto:support@propease.app?subject=Owner%20support%20request'
    } else {
      navigate('/tenant/lease-chat')
    }
  }

  return (
    <div className="page">
      <PageHeader
        title="Support"
        subtitle="Real humans, plus an assistant that never sleeps."
        action={
          <Button icon={<Icon name="chat" size={16} />} onClick={openAssistant}>
            Start a chat
          </Button>
        }
      />

      <div className="support-grid">
        <article className="support-card">
          <span className="support-card__icon support-card__icon--mint">
            <Icon name="chat" size={19} />
          </span>
          <h3>{isOwner ? 'Property expert' : 'Lease assistant'}</h3>
          <p>
            {isOwner
              ? 'Get a second opinion on pricing, vendors and tenant questions.'
              : 'Instant answers pulled straight from your lease document.'}
          </p>
          <Button variant="soft" size="sm" className="support-card__cta" onClick={openAssistant}>
            {isOwner ? 'Email the team' : 'Open assistant'}
          </Button>
        </article>

        <article className="support-card">
          <span className="support-card__icon support-card__icon--yellow">
            <Icon name="clock" size={19} />
          </span>
          <h3>Call support</h3>
          <p>Mon–Sat, 9am–7pm. Emergency line stays open around the clock.</p>
          <a className="support-card__link" href="tel:+919000012345">
            +91 90000 12345
          </a>
        </article>

        <article className="support-card">
          <span className="support-card__icon support-card__icon--blue">
            <Icon name="file" size={19} />
          </span>
          <h3>Help centre</h3>
          <p>Short guides for maintenance, payments and lease terms.</p>
          <a className="support-card__link" href="#faq">
            Browse the FAQ
            <Icon name="arrowRight" size={14} />
          </a>
        </article>
      </div>

      <div id="faq">
        <Card title="Frequently asked" subtitle="Quick answers to the usual questions">
          <div className="faq">
            {faqs.map((item) => (
              <details className="faq__item" key={item.q}>
                <summary>
                  <span>{item.q}</span>
                  <span className="faq__icon">
                    <Icon name="plus" size={15} />
                  </span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
