import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import DataTable from '../../components/ui/DataTable.jsx'
import Icon from '../../components/ui/Icon.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import Pill from '../../components/ui/Pill.jsx'
import { leaseFacts, tenantBookings } from '../../data/mock.js'
import { downloadCsv } from '../../lib/download.js'
import './TenantBookings.css'

const columns = [
  {
    key: 'property',
    header: 'Property',
    render: (row) => (
      <div className="cell-stack">
        <strong>{row.property}</strong>
        <span className="cell-muted">{row.city}</span>
      </div>
    ),
  },
  {
    key: 'period',
    header: 'Period',
    render: (row) => (
      <div className="cell-stack">
        <span>
          {row.from} → {row.to}
        </span>
        <span className="cell-muted">{row.nights}</span>
      </div>
    ),
  },
  { key: 'amount', header: 'Rent', render: (row) => <strong>{row.amount}</strong> },
  {
    key: 'status',
    header: 'Status',
    render: (row) => <Pill tone={row.statusTone}>{row.status}</Pill>,
  },
]

export default function TenantBookings() {
  const downloadLease = () => {
    downloadCsv('propease-lease-summary.csv', [
      ['Field', 'Value'],
      ['Property', '3B, Sunrise Apartments'],
      ['Address', 'Velachery, Chennai'],
      ...leaseFacts.map((fact) => [fact.label, fact.value]),
    ])
  }

  return (
    <div className="page">
      <PageHeader
        title="My bookings"
        subtitle="Your current home and past stays"
        action={
          <Button
            variant="outline"
            icon={<Icon name="download" size={16} />}
            onClick={downloadLease}
          >
            Download lease
          </Button>
        }
      />

      <section className="home-card">
        <div className="home-card__top">
          <div>
            <span className="home-card__eyebrow">Current home</span>
            <h2>3B, Sunrise Apartments</h2>
            <p>
              <Icon name="pin" size={13} />
              Velachery, Chennai
            </p>
          </div>
          <Pill tone="mint" dot>
            Active lease
          </Pill>
        </div>

        <div className="lease-facts">
          {leaseFacts.map((fact) => (
            <div className="lease-fact" key={fact.label}>
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <Card title="Booking history" subtitle="Your rental agreements with PropEase" flush>
        <DataTable columns={columns} rows={tenantBookings} />
      </Card>
    </div>
  )
}
