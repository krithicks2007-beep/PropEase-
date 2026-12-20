import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button.jsx'
import Field from '../../components/ui/Field.jsx'
import Icon from '../../components/ui/Icon.jsx'
import Modal from '../../components/ui/Modal.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import Pill from '../../components/ui/Pill.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import { properties as initialProperties } from '../../data/mock.js'
import './OwnerProperties.css'

const TONES = ['mint', 'blue', 'pink']

export default function OwnerProperties() {
  const navigate = useNavigate()
  const [list, setList] = useState(initialProperties)
  const [addOpen, setAddOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [name, setName] = useState('')
  const [city, setCity] = useState('Chennai')
  const [tenant, setTenant] = useState('')
  const [rent, setRent] = useState('22000')
  const [lease, setLease] = useState('Dec 2026')

  const monthly = list.reduce(
    (total, property) => total + Number(property.rent.replace(/[^\d]/g, '')),
    0,
  )
  const tickets = list.reduce((total, property) => total + property.tickets, 0)
  const occupiedCount = list.filter((property) => property.tenant && property.tenant !== 'Vacant').length

  const openAdd = () => {
    setName('')
    setCity('Chennai')
    setTenant('')
    setRent('22000')
    setLease('Dec 2026')
    setAddOpen(true)
  }

  const saveProperty = (event) => {
    event.preventDefault()
    if (!name.trim()) return

    setList((current) => [
      ...current,
      {
        id: `prop-${Date.now()}`,
        name: name.trim(),
        city: city.trim() || 'Chennai',
        tenant: tenant.trim() || 'Vacant',
        rent: `₹${Number(rent || 0).toLocaleString('en-IN')}`,
        lease: lease.trim() || '—',
        tickets: 0,
        tone: TONES[current.length % TONES.length],
      },
    ])
    setAddOpen(false)
  }

  return (
    <div className="page">
      <PageHeader
        title="My Properties"
        subtitle={`${list.length} active properties, ${occupiedCount} occupied`}
        action={
          <Button icon={<Icon name="plus" size={16} />} onClick={openAdd}>
            Add property
          </Button>
        }
      />

      <div className="stats">
        <StatCard
          label="Total properties"
          value={String(list.length)}
          meta={`${occupiedCount} occupied`}
          icon={<Icon name="building" size={17} />}
          tone="mint"
        />
        <StatCard
          label="Monthly rent roll"
          value={`₹${monthly.toLocaleString('en-IN')}`}
          meta={`Across ${list.length} units`}
          icon={<Icon name="card" size={17} />}
          tone="yellow"
        />
        <StatCard
          label="Open tickets"
          value={String(tickets)}
          meta="2 need approval"
          icon={<Icon name="wrench" size={17} />}
          tone="red"
        />
        <StatCard
          label="Occupancy"
          value={`${Math.round((occupiedCount / Math.max(list.length, 1)) * 100)}%`}
          meta={`${occupiedCount} of ${list.length} rented`}
          icon={<Icon name="users" size={17} />}
          tone="blue"
        />
      </div>

      <div className="prop-grid">
        {list.map((property) => (
          <article className="prop" key={property.id}>
            <div className={`prop__top prop__top--${property.tone}`}>
              <span className="prop__icon">
                <Icon name="building" size={18} />
              </span>
              <div className="prop__heading">
                <h3>{property.name}</h3>
                <p>
                  <Icon name="pin" size={12} />
                  {property.city}
                </p>
              </div>
            </div>

            <div className="prop__body">
              <div className="prop__row">
                <span>Tenant</span>
                <strong>{property.tenant}</strong>
              </div>
              <div className="prop__row">
                <span>Monthly rent</span>
                <strong className="prop__rent">{property.rent}</strong>
              </div>
              <div className="prop__row">
                <span>Lease until</span>
                <strong>{property.lease}</strong>
              </div>
              <div className="prop__row">
                <span>Open tickets</span>
                <strong>{property.tickets}</strong>
              </div>

              <div className="prop__foot">
                <Pill tone={property.tenant === 'Vacant' ? 'yellow' : 'mint'} dot>
                  {property.tenant === 'Vacant' ? 'Vacant' : 'Occupied'}
                </Pill>
                <button type="button" className="link" onClick={() => setSelected(property)}>
                  Manage
                  <Icon name="chevronRight" size={13} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add a property"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={saveProperty} disabled={!name.trim()}>
              Save property
            </Button>
          </>
        }
      >
        <form className="prop-form" onSubmit={saveProperty}>
          <Field label="Property name" htmlFor="prop-name">
            <input
              id="prop-name"
              className="input"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. 4A, Marina Residency"
              required
            />
          </Field>

          <Field label="Locality / City" htmlFor="prop-city">
            <input
              id="prop-city"
              className="input"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="e.g. Adyar, Chennai"
            />
          </Field>

          <div className="prop-form__row">
            <Field label="Monthly rent (₹)" htmlFor="prop-rent">
              <input
                id="prop-rent"
                className="input"
                inputMode="numeric"
                value={rent}
                onChange={(event) => setRent(event.target.value.replace(/[^\d]/g, ''))}
              />
            </Field>
            <Field label="Lease until" htmlFor="prop-lease">
              <input
                id="prop-lease"
                className="input"
                value={lease}
                onChange={(event) => setLease(event.target.value)}
                placeholder="e.g. Dec 2026"
              />
            </Field>
          </div>

          <Field label="Current tenant" htmlFor="prop-tenant" hint="Leave blank if currently vacant.">
            <input
              id="prop-tenant"
              className="input"
              value={tenant}
              onChange={(event) => setTenant(event.target.value)}
              placeholder="e.g. Meera Krishnan"
            />
          </Field>
        </form>
      </Modal>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name || 'Property details'}
        footer={
          <Button variant="outline" size="sm" onClick={() => setSelected(null)}>
            Close
          </Button>
        }
      >
        {selected ? (
          <div className="prop-manage">
            <div className="prop-manage__summary">
              <div className="prop__row">
                <span>Location</span>
                <strong>{selected.city}</strong>
              </div>
              <div className="prop__row">
                <span>Tenant</span>
                <strong>{selected.tenant}</strong>
              </div>
              <div className="prop__row">
                <span>Monthly rent</span>
                <strong className="prop__rent">{selected.rent}</strong>
              </div>
              <div className="prop__row">
                <span>Lease until</span>
                <strong>{selected.lease}</strong>
              </div>
              <div className="prop__row">
                <span>Open tickets</span>
                <strong>{selected.tickets}</strong>
              </div>
            </div>

            <div className="prop-manage__actions">
              <Button
                variant="soft"
                size="sm"
                onClick={() => {
                  setSelected(null)
                  navigate('/owner/maintenance')
                }}
              >
                View maintenance
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelected(null)
                  navigate('/owner/payments')
                }}
              >
                View payments
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelected(null)
                  navigate('/owner/rent-predictor')
                }}
              >
                Estimate fair rent
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
