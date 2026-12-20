import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import InfoRow, { InfoChip } from '../../components/ui/InfoRow.jsx'
import ListRow from '../../components/ui/ListRow.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import Pill from '../../components/ui/Pill.jsx'
import PromoCard from '../../components/ui/PromoCard.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import { tenantPayments, tenantTickets, upcoming } from '../../data/mock.js'
import { downloadCsv } from '../../lib/download.js'
import '../shared/Dashboard.css'

const TICKET_TONES = {
  Open: { tone: 'red', icon: 'alert' },
  'In Progress': { tone: 'yellow', icon: 'clock' },
  Resolved: { tone: 'mint', icon: 'check' },
}

const SUMMARY = [
  {
    label: 'Monthly rent',
    value: '₹18,000',
    meta: 'Due on the 5th',
    icon: 'home',
    tone: 'mint',
  },
  {
    label: 'Lease ends',
    value: 'Dec 2026',
    meta: 'Notice period · 2 months',
    icon: 'file',
    tone: 'blue',
  },
  {
    label: 'Open requests',
    value: '1',
    meta: 'Plumber visiting in 24 hrs',
    icon: 'wrench',
    tone: 'yellow',
  },
  {
    label: 'Paid this year',
    value: '₹2,16,000',
    meta: '12 payments on time',
    icon: 'check',
    tone: 'pink',
  },
]

export default function TenantDashboard() {
  const navigate = useNavigate()
  const recentPayments = tenantPayments.slice(0, 3)
  const recentTickets = tenantTickets.slice(0, 3)

  const exportStatement = () => {
    downloadCsv('propease-statement.csv', [
      ['PropEase statement — 3B, Sunrise Apartments'],
      [],
      ['Metric', 'Value'],
      ...SUMMARY.map((item) => [item.label, item.value]),
      [],
      ['Upcoming item', 'Status', 'Amount', 'When'],
      ...upcoming.map((item) => [item.title, item.status, item.amount, item.meta]),
      [],
      ['Month', 'Amount', 'Paid on', 'Status'],
      ...recentPayments.map((item) => [item.month, item.amount, item.paidOn, item.status]),
    ])
  }

  return (
    <div className="page dashboard">
      <PageHeader
        title="My Home"
        subtitle="3B, Sunrise Apartments · Velachery, Chennai"
        action={
          <Button pill icon={<Icon name="download" size={16} />} onClick={exportStatement}>
            Download statement
          </Button>
        }
      />

      <div className="stats">
        {SUMMARY.map((item) => (
          <StatCard
            key={item.label}
            label={item.label}
            value={item.value}
            meta={item.meta}
            tone={item.tone}
            icon={<Icon name={item.icon} size={17} />}
          />
        ))}
      </div>

      <div className="dashboard__bottom">
        <section className="dashboard__list">
          <div className="section-head">
            <h2>Upcoming</h2>
            <button type="button" className="link" onClick={() => navigate('/tenant/payments')}>
              Show all
              <Icon name="chevronRight" size={14} />
            </button>
          </div>

          <div className="list">
            {upcoming.map((item) => (
              <ListRow
                key={item.id}
                item={item}
                onMore={() => navigate('/tenant/payments')}
              />
            ))}
          </div>
        </section>

        <PromoCard
          title="Rent due soon!"
          text="Pay before 5 March to keep your streak and avoid a late fee."
          cta="Pay now"
          onCta={() => navigate('/tenant/payments')}
        />
      </div>

      <div className="home-cards">
        <Card
          title="Payment history"
          subtitle="Your latest rent payments"
          flush
          action={
            <button type="button" className="link" onClick={() => navigate('/tenant/payments')}>
              View all
              <Icon name="chevronRight" size={13} />
            </button>
          }
        >
          <div className="info-list">
            {recentPayments.map((payment) => (
              <InfoRow
                key={payment.id}
                media={
                  <InfoChip
                    tone={payment.tone}
                    icon={
                      <Icon
                        name={payment.tone === 'mint' ? 'check' : 'clock'}
                        size={15}
                      />
                    }
                  />
                }
                title={payment.month}
                sub={`Paid ${payment.paidOn}`}
                value={payment.amount}
                trail={<Pill tone={payment.tone}>{payment.status}</Pill>}
              />
            ))}
          </div>
        </Card>

        <Card
          title="My requests"
          subtitle="Latest updates on your tickets"
          flush
          action={
            <button type="button" className="link" onClick={() => navigate('/tenant/maintenance')}>
              View all
              <Icon name="chevronRight" size={13} />
            </button>
          }
        >
          <div className="info-list">
            {recentTickets.map((ticket) => {
              const meta = TICKET_TONES[ticket.status] || TICKET_TONES.Open
              return (
                <InfoRow
                  key={ticket.id}
                  media={
                    <InfoChip
                      tone={meta.tone}
                      icon={<Icon name={meta.icon} size={15} />}
                    />
                  }
                  title={ticket.issue}
                  sub={`${ticket.id} · ${ticket.category} · ${ticket.severity} priority`}
                  trail={<Pill tone={meta.tone}>{ticket.status}</Pill>}
                />
              )
            })}
          </div>
        </Card>
      </div>
    </div>
  )
}
