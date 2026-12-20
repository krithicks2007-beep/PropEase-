import { useMemo, useRef, useState } from 'react'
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
import { tenantTickets } from '../../data/mock.js'
import './TenantMaintenance.css'

const statusTone = {
  Open: 'red',
  'In Progress': 'yellow',
  Resolved: 'mint',
}

function classifyIssue(text) {
  const value = text.toLowerCase()

  if (/leak|water|pipe|tap|drain|flush|seep|damp/.test(value)) {
    return {
      category: 'Plumbing',
      severity: 'High',
      eta: '~2 days',
      action:
        'Call a licensed plumber within 24 hours. Ceiling leaks can cause structural damage if left unaddressed.',
    }
  }
  if (/light|switch|wire|electric|socket|short|fan|spark/.test(value)) {
    return {
      category: 'Electrical',
      severity: 'Medium',
      eta: '~3 days',
      action:
        'Schedule a licensed electrician within 3 days and avoid using the circuit until it has been checked.',
    }
  }
  if (/lock|door|window|ceiling|crack|wall|floor|broken/.test(value)) {
    return {
      category: 'Structural',
      severity: 'High',
      eta: '~1 day',
      action:
        'Arrange a carpenter or locksmith today — this is a security and safety risk.',
    }
  }
  if (/ac|fridge|washing|geyser|appliance|microwave|oven/.test(value)) {
    return {
      category: 'Appliance',
      severity: 'Medium',
      eta: '~3 days',
      action:
        'Book an appliance technician and check whether the unit is still under warranty.',
    }
  }
  return {
    category: 'Other',
    severity: 'Low',
    eta: '~5 days',
    action: 'Review the issue with the owner and assign the right vendor.',
  }
}

export default function TenantMaintenance() {
  const [tickets, setTickets] = useState(tenantTickets)
  const [open, setOpen] = useState(false)
  const [description, setDescription] = useState('')
  const [photoName, setPhotoName] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState(null)
  const fileInputRef = useRef(null)

  const counts = useMemo(
    () => ({
      open: tickets.filter((ticket) => ticket.status === 'Open').length,
      progress: tickets.filter((ticket) => ticket.status === 'In Progress').length,
      resolved: tickets.filter((ticket) => ticket.status === 'Resolved').length,
    }),
    [tickets],
  )

  const openModal = () => {
    setDescription('')
    setPhotoName('')
    setAnalysis(null)
    setAnalyzing(false)
    setOpen(true)
  }

  const closeModal = () => {
    setOpen(false)
    setAnalyzing(false)
    setAnalysis(null)
  }

  const submitIssue = (event) => {
    event.preventDefault()
    if (!description.trim() || analyzing) return

    setAnalyzing(true)
    window.setTimeout(() => {
      const result = classifyIssue(description)
      setAnalysis(result)
      setAnalyzing(false)
      setTickets((current) => [
        {
          id: `TKT-${Date.now().toString().slice(-4)}`,
          property: '3B, Sunrise Apartments',
          issue: description.trim(),
          category: result.category,
          severity: result.severity,
          action: result.action,
          date: 'Today',
          status: 'Open',
        },
        ...current,
      ])
    }, 1500)
  }

  const columns = [
    {
      key: 'issue',
      header: 'Issue',
      render: (row) => (
        <div className="cell-stack">
          <strong className="ticket-issue">{row.issue}</strong>
          <span className="cell-muted">
            {row.id} · {row.property}
          </span>
        </div>
      ),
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
      header: 'Update',
      render: (row) => <span className="ticket-action">{row.action}</span>,
    },
    { key: 'date', header: 'Date' },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <Pill tone={statusTone[row.status]}>{row.status}</Pill>,
    },
  ]

  return (
    <div className="page">
      <PageHeader
        title="Maintenance"
        subtitle="Report an issue and let AI sort out the urgency"
        action={
          <Button icon={<Icon name="plus" size={16} />} onClick={openModal}>
            Report an issue
          </Button>
        }
      />

      <div className="stats">
        <StatCard
          label="Open"
          value={String(counts.open)}
          meta="Waiting on the owner"
          icon={<Icon name="alert" size={17} />}
          tone="red"
        />
        <StatCard
          label="In progress"
          value={String(counts.progress)}
          meta="Vendor scheduled"
          icon={<Icon name="clock" size={17} />}
          tone="yellow"
        />
        <StatCard
          label="Resolved"
          value={String(counts.resolved)}
          meta="Lifetime"
          icon={<Icon name="check" size={17} />}
          tone="mint"
        />
      </div>

      <Card title="My tickets" subtitle="Every request you have raised" flush>
        <DataTable columns={columns} rows={tickets} />
      </Card>

      <Modal
        open={open}
        onClose={closeModal}
        title={analysis ? 'AI classification complete' : 'Report an issue'}
      >
        {analysis ? (
          <div className="ai-result">
            <div className="ai-result__head">
              <span className="ai-result__icon">
                <Icon name="sparkles" size={20} />
              </span>
              <div>
                <h4>Ticket created</h4>
                <p>Priya Mehta has been notified.</p>
              </div>
            </div>

            <div className="ai-result__tags">
              <span className="ai-tag ai-tag--cat">{analysis.category}</span>
              <span className="ai-tag ai-tag--sev">{analysis.severity} severity</span>
              <span className="ai-tag ai-tag--time">{analysis.eta} to resolve</span>
            </div>

            <div className="ai-result__action">
              <strong>Suggested action for the owner</strong>
              <p>{analysis.action}</p>
            </div>

            <div className="ai-result__success">
              <Icon name="check" size={15} />
              Request submitted — you will be notified on updates.
            </div>

            <Button block variant="outline" onClick={closeModal}>
              Close
            </Button>
          </div>
        ) : (
          <form className="report-form" onSubmit={submitIssue}>
            <Field label="Describe your issue" htmlFor="issue-description">
              <textarea
                id="issue-description"
                className="textarea"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="e.g. Water is leaking from the bathroom ceiling since last night. It's dripping onto the floor and I'm worried about damage..."
              />
            </Field>

            <Field label="Attach a photo" hint="Optional — helps the owner assess the issue faster.">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (file) setPhotoName(file.name)
                }}
              />
              <button
                type="button"
                className={`upload-box${photoName ? ' has-file' : ''}`}
                onClick={() => fileInputRef.current?.click()}
              >
                <Icon name={photoName ? 'check' : 'file'} size={17} />
                {photoName ? `${photoName} · Click to change` : 'Click to upload a photo of the issue'}
              </button>
            </Field>

            <Button type="submit" block loading={analyzing}>
              {analyzing ? 'Analysing with AI…' : 'Submit request'}
            </Button>
          </form>
        )}
      </Modal>
    </div>
  )
}
