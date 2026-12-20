import { useState } from 'react'
import Avatar from '../../components/ui/Avatar.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import DataTable from '../../components/ui/DataTable.jsx'
import Icon from '../../components/ui/Icon.jsx'
import Modal from '../../components/ui/Modal.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import Pill from '../../components/ui/Pill.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import { ownerBookings as initialBookings } from '../../data/mock.js'
import { downloadCsv } from '../../lib/download.js'

export default function OwnerBookings() {
  const [bookings, setBookings] = useState(initialBookings)
  const [selected, setSelected] = useState(null)

  const approveBooking = (id) => {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === id ? { ...booking, status: 'Approved', statusTone: 'mint' } : booking,
      ),
    )
    setSelected((current) =>
      current && current.id === id
        ? { ...current, status: 'Approved', statusTone: 'mint' }
        : current,
    )
  }

  const columns = [
    {
      key: 'guest',
      header: 'Guest',
      render: (row) => (
        <div className="cell-person">
          <Avatar initials={row.initials} size={30} tone="mint" />
          <div className="cell-stack">
            <strong>{row.guest}</strong>
            <span className="cell-muted">{row.id}</span>
          </div>
        </div>
      ),
    },
    { key: 'property', header: 'Property' },
    {
      key: 'dates',
      header: 'Dates',
      render: (row) => (
        <div className="cell-stack">
          <span>
            {row.checkIn} → {row.checkOut}
          </span>
          <span className="cell-muted">{row.nights} nights</span>
        </div>
      ),
    },
    { key: 'amount', header: 'Amount', render: (row) => <strong>{row.amount}</strong> },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Pill tone={row.statusTone}>{row.status}</Pill>,
    },
    {
      key: 'action',
      header: '',
      align: 'right',
      render: (row) => (
        <Button variant="outline" size="xs" onClick={() => setSelected(row)}>
          View
        </Button>
      ),
    },
  ]

  const exportBookings = () => {
    downloadCsv('propease-bookings.csv', [
      ['Booking', 'Guest', 'Property', 'Check-in', 'Check-out', 'Nights', 'Amount', 'Status'],
      ...bookings.map((booking) => [
        booking.id,
        booking.guest,
        booking.property,
        booking.checkIn,
        booking.checkOut,
        booking.nights,
        booking.amount,
        booking.status,
      ]),
    ])
  }

  return (
    <div className="page">
      <PageHeader
        title="Bookings"
        subtitle="Reservations and move-ins across all your properties"
        action={
          <Button
            variant="outline"
            icon={<Icon name="download" size={16} />}
            onClick={exportBookings}
          >
            Export
          </Button>
        }
      />

      <div className="stats">
        <StatCard
          label="This fortnight"
          value="₹10,844"
          meta="3 bookings"
          icon={<Icon name="card" size={17} />}
          tone="mint"
        />
        <StatCard
          label="Arriving today"
          value="3"
          meta={`${bookings.filter((b) => b.status === 'Pending').length} awaiting approval`}
          icon={<Icon name="calendar" size={17} />}
          tone="yellow"
        />
        <StatCard
          label="Average stay"
          value="4.3 nights"
          meta="Up 0.6 from last month"
          icon={<Icon name="clock" size={17} />}
          tone="blue"
        />
      </div>

      <Card
        title="All bookings"
        subtitle={`March 2025 · ${bookings.length} bookings`}
        action={<Pill tone="mint">{bookings.length} total</Pill>}
        flush
      >
        <DataTable columns={columns} rows={bookings} />
      </Card>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Booking ${selected.id}` : 'Booking details'}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setSelected(null)}>
              Close
            </Button>
            {selected?.status === 'Pending' ? (
              <Button size="sm" onClick={() => approveBooking(selected.id)}>
                Approve booking
              </Button>
            ) : null}
          </>
        }
      >
        {selected ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Avatar initials={selected.initials} size={38} tone="mint" />
              <div>
                <strong style={{ display: 'block', fontSize: '14px', color: 'var(--ink-900)' }}>
                  {selected.guest}
                </strong>
                <span style={{ fontSize: '12px', color: 'var(--ink-400)' }}>
                  {selected.property}
                </span>
              </div>
              <div style={{ marginLeft: 'auto' }}>
                <Pill tone={selected.statusTone}>{selected.status}</Pill>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                padding: '14px 16px',
                borderRadius: '13px',
                background: '#f8fbfc',
                fontSize: '12.5px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <span className="muted">Check-in</span>
                <strong>{selected.checkIn}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <span className="muted">Check-out</span>
                <strong>{selected.checkOut}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <span className="muted">Stay duration</span>
                <strong>{selected.nights} nights</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                <span className="muted">Total amount</span>
                <strong style={{ color: 'var(--teal-600)' }}>{selected.amount}</strong>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
