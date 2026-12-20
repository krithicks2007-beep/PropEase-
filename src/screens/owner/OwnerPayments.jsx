import { useState } from 'react'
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
import { ownerPayments } from '../../data/mock.js'
import './OwnerPayments.css'

const TENANT_PROPERTY = {
  'Rahul Sharma': '3B Sunrise Apartments',
  'Ananya Rajan': '12A Green View',
  'Karthik Nair': '7 Palm Grove',
}

export default function OwnerPayments() {
  const [payments, setPayments] = useState(ownerPayments)
  const [open, setOpen] = useState(false)
  const [tenant, setTenant] = useState('Rahul Sharma')
  const [amount, setAmount] = useState('18000')
  const [date, setDate] = useState('')

  const columns = [
    {
      key: 'tenant',
      header: 'Tenant',
      render: (row) => (
        <div className="cell-person">
          <Avatar initials={row.initials} size={30} tone="mint" />
          <div className="cell-stack">
            <strong>{row.tenant}</strong>
            <span className="cell-muted">{row.property}</span>
          </div>
        </div>
      ),
    },
    { key: 'rent', header: 'Rent', render: (row) => <strong>{row.rent}</strong> },
    { key: 'due', header: 'Due date' },
    { key: 'paid', header: 'Paid on' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Pill tone={row.tone}>{row.status}</Pill>,
    },
  ]

  const savePayment = (event) => {
    event.preventDefault()
    const initials = tenant
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()

    setPayments((current) => [
      {
        id: `PAY-${Date.now()}`,
        tenant,
        initials,
        property: TENANT_PROPERTY[tenant],
        rent: `₹${Number(amount || 0).toLocaleString('en-IN')}`,
        due: '—',
        paid: date || 'Today',
        status: 'Paid',
        tone: 'mint',
      },
      ...current,
    ])
    setOpen(false)
    setDate('')
  }

  return (
    <div className="page">
      <PageHeader
        title="Rent Payments"
        subtitle="December 2024 — all properties"
        action={
          <Button icon={<Icon name="plus" size={16} />} onClick={() => setOpen(true)}>
            Log payment
          </Button>
        }
      />

      <div className="stats">
        <StatCard
          label="Collected"
          value="₹54,000"
          meta="December 2024"
          icon={<Icon name="card" size={17} />}
          tone="mint"
        />
        <StatCard
          label="Pending"
          value="₹18,000"
          meta="Due Jan 5"
          icon={<Icon name="clock" size={17} />}
          tone="yellow"
        />
        <StatCard
          label="Late flags"
          value="1"
          meta="Rahul Sharma"
          icon={<Icon name="alert" size={17} />}
          tone="red"
        />
      </div>

      <div className="notice">
        <span className="notice__icon">
          <Icon name="alert" size={16} />
        </span>
        <p>
          <strong>AI flag:</strong> Rahul Sharma (3B Sunrise) has been late 2 of the last 3
          months. Consider a proactive conversation before it becomes a pattern.
        </p>
      </div>

      <Card title="Payment status" subtitle="Live view of the current cycle" flush>
        <DataTable columns={columns} rows={payments} />
      </Card>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Log a rent payment"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={savePayment}>
              Save payment
            </Button>
          </>
        }
      >
        <form className="pay-form" onSubmit={savePayment}>
          <Field label="Tenant" htmlFor="pay-tenant">
            <select
              id="pay-tenant"
              className="select"
              value={tenant}
              onChange={(event) => setTenant(event.target.value)}
            >
              {Object.keys(TENANT_PROPERTY).map((name) => (
                <option key={name} value={name}>
                  {name} · {TENANT_PROPERTY[name]}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Amount received (₹)" htmlFor="pay-amount">
            <input
              id="pay-amount"
              className="input"
              inputMode="numeric"
              value={amount}
              onChange={(event) => setAmount(event.target.value.replace(/[^\d]/g, ''))}
            />
          </Field>

          <Field label="Paid on" htmlFor="pay-date" hint="Leave blank to use today's date.">
            <input
              id="pay-date"
              className="input"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </Field>
        </form>
      </Modal>
    </div>
  )
}
