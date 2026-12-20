import { useState } from 'react'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import DataTable from '../../components/ui/DataTable.jsx'
import Icon from '../../components/ui/Icon.jsx'
import Modal from '../../components/ui/Modal.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import Pill from '../../components/ui/Pill.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import { tenantPayments } from '../../data/mock.js'
import './TenantPayments.css'

const columns = [
  { key: 'month', header: 'Month', render: (row) => <strong>{row.month}</strong> },
  { key: 'amount', header: 'Amount' },
  { key: 'paidOn', header: 'Paid on' },
  {
    key: 'status',
    header: 'Status',
    render: (row) => <Pill tone={row.tone}>{row.status}</Pill>,
  },
]

export default function TenantPayments() {
  const [open, setOpen] = useState(false)
  const [stage, setStage] = useState('form')
  const [method, setMethod] = useState('upi')

  const startPayment = () => {
    setStage('form')
    setOpen(true)
  }

  const closePayment = () => {
    setOpen(false)
    setStage('form')
  }

  const confirmPayment = () => {
    setStage('processing')
    window.setTimeout(() => setStage('done'), 1300)
  }

  return (
    <div className="page">
      <PageHeader
        title="Payments"
        subtitle="3B Sunrise Apartments — monthly rent history"
        action={
          <Button icon={<Icon name="card" size={16} />} onClick={startPayment}>
            Pay rent
          </Button>
        }
      />

      <div className="stats">
        <StatCard
          label="Monthly rent"
          value="₹18,000"
          meta="Due on the 5th"
          icon={<Icon name="home" size={17} />}
          tone="mint"
        />
        <StatCard
          label="Paid this year"
          value="₹2,16,000"
          meta="12 payments"
          icon={<Icon name="check" size={17} />}
          tone="blue"
        />
        <StatCard
          label="Next due"
          value="Jan 5"
          meta="4 days away"
          icon={<Icon name="clock" size={17} />}
          tone="yellow"
        />
      </div>

      <Card title="Payment history" subtitle="Every rent payment on record" flush>
        <DataTable columns={columns} rows={tenantPayments} />
      </Card>

      <Modal open={open} onClose={closePayment} title="Pay rent">
        {stage === 'form' ? (
          <div className="pay-flow">
            <div className="pay-summary">
              <span className="pay-summary__label">January 2025 rent</span>
              <strong className="pay-summary__amount">₹18,000</strong>
              <span className="pay-summary__meta">Due Jan 5 · 3B, Sunrise Apartments</span>
            </div>

            <div className="pay-methods" role="group" aria-label="Payment method">
              <button
                type="button"
                className={`pay-method${method === 'upi' ? ' is-active' : ''}`}
                onClick={() => setMethod('upi')}
              >
                <span className="pay-method__icon">📱</span>
                <span>
                  <strong>UPI</strong>
                  <small>Google Pay, PhonePe</small>
                </span>
              </button>
              <button
                type="button"
                className={`pay-method${method === 'card' ? ' is-active' : ''}`}
                onClick={() => setMethod('card')}
              >
                <span className="pay-method__icon">💳</span>
                <span>
                  <strong>Card</strong>
                  <small>Debit or credit</small>
                </span>
              </button>
            </div>

            <Button block onClick={confirmPayment}>
              Pay ₹18,000
            </Button>
            <p className="pay-note">Demo payment — no money will be charged.</p>
          </div>
        ) : stage === 'processing' ? (
          <div className="pay-state">
            <span className="spinner spinner--teal" />
            <h4>Processing payment…</h4>
            <p>Please keep this window open.</p>
          </div>
        ) : (
          <div className="pay-state">
            <span className="pay-state__icon">
              <Icon name="check" size={24} strokeWidth={2.2} />
            </span>
            <h4>Payment successful</h4>
            <p>₹18,000 paid to Priya Mehta for January 2025.</p>
            <Button variant="outline" onClick={closePayment}>
              Done
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}
