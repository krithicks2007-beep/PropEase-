import { useNavigate } from 'react-router-dom'
import Avatar from '../../components/ui/Avatar.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import InfoRow, { InfoChip } from '../../components/ui/InfoRow.jsx'
import ListRow from '../../components/ui/ListRow.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import Pill from '../../components/ui/Pill.jsx'
import PromoCard from '../../components/ui/PromoCard.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import { arrivals, ownerActivity, ownerPayments } from '../../data/mock.js'
import { downloadCsv } from '../../lib/download.js'
import '../shared/Dashboard.css'

const RENT_TONES = ['mint', 'blue', 'pink']

const SUMMARY = [
  {
    label: 'Earned this fortnight',
    value: '₹10,844',
    meta: '3 bookings · 1–14 March',
    icon: 'card',
    tone: 'mint',
  },
  {
    label: 'Occupancy',
    value: '100%',
    meta: '3 of 3 homes rented',
    icon: 'home',
    tone: 'blue',
  },
  {
    label: 'Arriving today',
    value: '3',
    meta: '1 awaiting approval',
    icon: 'calendar',
    tone: 'yellow',
  },
  {
    label: 'Open tickets',
    value: '2',
    meta: 'Awaiting your approval',
    icon: 'alert',
    tone: 'red',
  },
]

export default function OwnerDashboard() {
  const navigate = useNavigate()

  const exportReport = () => {
    downloadCsv('propease-report.csv', [
      ['PropEase report — 1 to 14 March'],
      [],
      ['Metric', 'Value'],
      ...SUMMARY.map((item) => [item.label, item.value]),
      [],
      ['Guest', 'Property', 'Nights', 'Status', 'Amount', 'Arrival'],
      ...arrivals.map((item) => [
        item.guest,
        item.title,
        item.sub,
        item.status,
        item.amount,
        item.meta,
      ]),
      [],
      ['Tenant', 'Property', 'Rent', 'Due', 'Paid on', 'Status'],
      ...ownerPayments.map((item) => [
        item.tenant,
        item.property,
        item.rent,
        item.due,
        item.paid,
        item.status,
      ]),
    ])
  }

  return (
    <div className="page dashboard">
      <PageHeader
        title="My Bookings"
        subtitle="Here’s what’s happening across your properties today."
        action={
          <Button pill icon={<Icon name="download" size={16} />} onClick={exportReport}>
            Download report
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
            <h2>Arriving today</h2>
            <button type="button" className="link" onClick={() => navigate('/owner/bookings')}>
              Show all
              <Icon name="chevronRight" size={14} />
            </button>
          </div>

          <div className="list">
            {arrivals.map((item) => (
              <ListRow
                key={item.id}
                item={item}
                onMore={() => navigate('/owner/bookings')}
              />
            ))}
          </div>
        </section>

        <PromoCard
          title="Low occupancy!"
          text="Create a last minute promotion to maximize your earnings this week."
          cta="Create"
          onCta={() => navigate('/owner/bookings')}
        />
      </div>

      <div className="home-cards">
        <Card
          title="Rent this cycle"
          subtitle="Live status of your tenants’ payments"
          flush
          action={
            <button type="button" className="link" onClick={() => navigate('/owner/payments')}>
              View all
              <Icon name="chevronRight" size={13} />
            </button>
          }
        >
          <div className="info-list">
            {ownerPayments.map((payment, index) => (
              <InfoRow
                key={payment.id}
                media={
                  <Avatar
                    initials={payment.initials}
                    size={32}
                    tone={RENT_TONES[index % RENT_TONES.length]}
                  />
                }
                title={payment.tenant}
                sub={payment.property}
                value={payment.rent}
                trail={<Pill tone={payment.tone}>{payment.status}</Pill>}
              />
            ))}
          </div>
        </Card>

        <Card title="Recent activity" subtitle="What happened on your properties" flush>
          <div className="info-list">
            {ownerActivity.map((item) => (
              <InfoRow
                key={item.id}
                media={
                  <InfoChip
                    tone={item.tone}
                    icon={<Icon name={item.icon} size={15} />}
                  />
                }
                title={item.title}
                sub={item.sub}
              />
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
