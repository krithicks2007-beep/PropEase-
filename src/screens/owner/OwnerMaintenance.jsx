import { useMemo, useState } from 'react'
import Avatar from '../../components/ui/Avatar.jsx'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import DataTable from '../../components/ui/DataTable.jsx'
import Field from '../../components/ui/Field.jsx'
import Icon from '../../components/ui/Icon.jsx'
import Modal from '../../components/ui/Modal.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import Pill from '../../components/ui/Pill.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import Tag, { severityTone } from '../../components/ui/Tag.jsx'
import { ownerTickets } from '../../data/mock.js'
import './OwnerMaintenance.css'

const statusTone = {
  Open: 'red',
  'In Progress': 'yellow',
  Resolved: 'mint',
  Declined: 'grey',
}

const VENDORS = [
  'Ravi Kumar · Licensed Plumber',
  'Suresh Babu · Certified Electrician',
  'Arjun Carpentry · Doors & Locks',
  'QuickFix Appliances · AC & Geyser',
]

export default function OwnerMaintenance() {
  const [tickets, setTickets] = useState(ownerTickets)
  const [vendorOpen, setVendorOpen] = useState(false)
  const [ticketId, setTicketId] = useState(ownerTickets[0]?.id || '')
  const [vendor, setVendor] = useState(VENDORS[0])

  const counts = useMemo(
    () => ({
      open: tickets.filter((ticket) => ticket.status === 'Open').length,
      progress: tickets.filter((ticket) => ticket.status === 'In Progress').length,
      resolved: tickets.filter((ticket) => ticket.status === 'Resolved').length,
    }),
    [tickets],
  )

  const assignableTickets = useMemo(
    () => tickets.filter((ticket) => ticket.status !== 'Resolved' && ticket.status !== 'Declined'),
    [tickets],
  )

  const setStatus = (id, status) => {
    setTickets((current) =>
      current.map((ticket) => (ticket.id === id ? { ...ticket, status } : ticket)),
    )
  }

  const openVendorModal = () => {
    const firstOpen = assignableTickets[0]?.id || tickets[0]?.id || ''
    setTicketId(firstOpen)
    setVendor(VENDORS[0])
    setVendorOpen(true)
  }

  const assignVendor = (event) => {
    event.preventDefault()
    if (!ticketId) return
    setTickets((current) =>
      current.map((ticket) =>
        ticket.id === ticketId
          ? {
              ...ticket,
              status: 'In Progress',
              action: `Assigned to ${vendor}. Scheduled within 24 hours.`,
            }
          : ticket,
      ),
    )
    setVendorOpen(false)
  }

  const columns = [
    {
      key: 'tenant',
      header: 'Tenant',
      render: (row) => (
        <div className="cell-person">
          <Avatar initials={row.initials} size={30} tone="mint" />
          <div className="cell-stack">
            <strong className="ticket-tenant">{row.tenant}</strong>
            <span className="cell-muted ticket-property">{row.property}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'issue',
      header: 'Issue',
      render: (row) => <span className="ticket-issue">{row.issue}</span>,
    },
    {
      key: 'tags',
      header: 'AI tags',
      render: (row) => (
        <div className="cell-tags">
          <Tag tone="cat">{row.category}</Tag>
          <Tag tone={severityTone(row.severity)}>{row.severity}</Tag>
        </div>
      ),
    },
    {
      key: 'action',
      header: 'AI suggestion',
      render: (row) => <span className="ticket-action">{row.action}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <Pill tone={statusTone[row.status] || 'grey'}>{row.status}</Pill>
      ),
    },
    {
      key: 'controls',
      header: 'Action',
      render: (row) => {
        if (row.status === 'Open') {
          return (
            <div className="cell-actions">
              <Button
                variant="soft"
                size="xs"
                onClick={() => setStatus(row.id, 'In Progress')}
              >
                Approve
              </Button>
              <Button
                variant="outline"
                size="xs"
                onClick={() => setStatus(row.id, 'Declined')}
              >
                Decline
              </Button>
            </div>
          )
        }
        if (row.status === 'In Progress') {
          return (
            <Button
              variant="soft"
              size="xs"
              onClick={() => setStatus(row.id, 'Resolved')}
            >
              Mark done
            </Button>
          )
        }
        return <span className="cell-muted">Closed</span>
      },
    },
  ]

  return (
    <div className="page">
      <PageHeader
        title="Maintenance"
        subtitle="AI-classified issues across all properties"
        action={
          <Button
            variant="outline"
            icon={<Icon name="wrench" size={16} />}
            onClick={openVendorModal}
            disabled={assignableTickets.length === 0}
          >
            Assign vendor
          </Button>
        }
      />

      <div className="stats">
        <StatCard
          label="Open tickets"
          value={String(counts.open)}
          meta="Awaiting your approval"
          icon={<Icon name="alert" size={17} />}
          tone="red"
        />
        <StatCard
          label="In progress"
          value={String(counts.progress)}
          meta="Vendors scheduled"
          icon={<Icon name="clock" size={17} />}
          tone="yellow"
        />
        <StatCard
          label="Resolved"
          value={String(counts.resolved)}
          meta="This month"
          icon={<Icon name="check" size={17} />}
          tone="mint"
        />
      </div>

      <Card title="All tickets" subtitle="Sorted by urgency" flush>
        <DataTable columns={columns} rows={tickets} />
      </Card>

      <Modal
        open={vendorOpen}
        onClose={() => setVendorOpen(false)}
        title="Assign a vendor"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setVendorOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={assignVendor} disabled={!ticketId}>
              Confirm assignment
            </Button>
          </>
        }
      >
        <form className="vendor-form" onSubmit={assignVendor}>
          <Field label="Ticket" htmlFor="vendor-ticket">
            <select
              id="vendor-ticket"
              className="select"
              value={ticketId}
              onChange={(event) => setTicketId(event.target.value)}
            >
              {assignableTickets.map((ticket) => (
                <option key={ticket.id} value={ticket.id}>
                  {ticket.id} · {ticket.property} ({ticket.category})
                </option>
              ))}
            </select>
          </Field>

          <Field
            label="Vendor"
            htmlFor="vendor-name"
            hint="Moves the ticket to In Progress and logs the vendor."
          >
            <select
              id="vendor-name"
              className="select"
              value={vendor}
              onChange={(event) => setVendor(event.target.value)}
            >
              {VENDORS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
        </form>
      </Modal>
    </div>
  )
}
