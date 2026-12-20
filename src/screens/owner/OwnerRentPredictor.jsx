import { useEffect, useRef, useState } from 'react'
import Button from '../../components/ui/Button.jsx'
import Card from '../../components/ui/Card.jsx'
import Field from '../../components/ui/Field.jsx'
import Icon from '../../components/ui/Icon.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import {
  AMENITIES,
  BHK_OPTIONS,
  LOCATIONS,
  estimateRent,
  locationRule,
} from '../../lib/rentEstimator.js'
import './OwnerRentPredictor.css'

const money = (value) => `₹${Number(value).toLocaleString('en-IN')}`

/* Breakdown amounts: base shows plain, adjustments show their sign */
function breakdownAmount(row) {
  if (row.kind === 'flat') return 'No change'
  if (row.kind === 'up') return `+${money(row.amount)}`
  if (row.kind === 'down') return `−${money(Math.abs(row.amount))}`
  return money(row.amount)
}

function MarketBar({ label, value, width, tone = 'teal' }) {
  return (
    <div className="market__row">
      <span className="market__label">{label}</span>
      <div className="market__track">
        <span className={`market__fill market__fill--${tone}`} style={{ width: `${width}%` }} />
      </div>
      <strong className={`market__value market__value--${tone}`}>{value}</strong>
    </div>
  )
}

export default function OwnerRentPredictor() {
  const [location, setLocation] = useState('velachery')
  const [bhk, setBhk] = useState(2)
  const [area, setArea] = useState('950')
  const [floor, setFloor] = useState('3')
  const [amenities, setAmenities] = useState(['parking', 'wifi', 'ac', 'furnished'])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  // Latest form values for the delayed "predict" step
  const inputsRef = useRef({ location, bhk, area, floor, amenities })
  inputsRef.current = { location, bhk, area, floor, amenities }
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  // Once a quote is on screen, re-run the same if / else rules whenever any choice changes
  useEffect(() => {
    setResult((current) =>
      current ? estimateRent({ location, bhk, area, floor, amenities }) : current,
    )
  }, [location, bhk, area, floor, amenities])

  const toggleAmenity = (id) => {
    setAmenities((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  const predict = () => {
    window.clearTimeout(timerRef.current)
    setLoading(true)
    timerRef.current = window.setTimeout(() => {
      setResult(estimateRent(inputsRef.current))
      setLoading(false)
    }, 900)
  }

  const locationInfo = locationRule(location)
  const locationHint =
    locationInfo.pct === 0
      ? `${locationInfo.place} · ${locationInfo.note.toLowerCase()} · no location adjustment`
      : `${locationInfo.place} · ${locationInfo.note.toLowerCase()} · ${
          locationInfo.pct > 0 ? '+' : '−'
        }${Math.abs(locationInfo.pct)}% on base rent`

  return (
    <div className="page">
      <PageHeader
        title="AI Rent Predictor"
        subtitle="Rule-based rent estimate — every choice changes the price"
      />

      <div className="predict">
        <Card title="Property details">
          <div className="predict__form">
            <Field label="Location" htmlFor="predict-location" hint={locationHint}>
              <select
                id="predict-location"
                className="select"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                {LOCATIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Bedrooms">
              <div className="seg" role="group" aria-label="Number of bedrooms">
                {BHK_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`seg__btn${bhk === option ? ' is-active' : ''}`}
                    onClick={() => setBhk(option)}
                    aria-pressed={bhk === option}
                  >
                    {option} BHK
                  </button>
                ))}
              </div>
            </Field>

            <div className="predict__row">
              <Field label="Area (sq ft)" htmlFor="predict-area">
                <input
                  id="predict-area"
                  className="input"
                  inputMode="numeric"
                  value={area}
                  onChange={(event) => setArea(event.target.value.replace(/[^\d]/g, ''))}
                />
              </Field>
              <Field label="Floor" htmlFor="predict-floor">
                <input
                  id="predict-floor"
                  className="input"
                  inputMode="numeric"
                  value={floor}
                  onChange={(event) => setFloor(event.target.value.replace(/[^\d]/g, ''))}
                />
              </Field>
            </div>

            <Field label="Amenities">
              <div className="predict__chips">
                {AMENITIES.map((amenity) => (
                  <button
                    key={amenity.id}
                    type="button"
                    className={`chip${amenities.includes(amenity.id) ? ' is-active' : ''}`}
                    onClick={() => toggleAmenity(amenity.id)}
                    aria-pressed={amenities.includes(amenity.id)}
                  >
                    <span aria-hidden="true">{amenity.emoji}</span>
                    {amenity.label}
                  </button>
                ))}
              </div>
            </Field>

            <Button block loading={loading} onClick={predict} className="predict__submit">
              {loading ? 'Predicting…' : 'Predict rent'}
            </Button>
          </div>
        </Card>

        <div>
          {result ? (
            <div className="rent-result">
              <div className="rent-result__eyebrow">
                <Icon name="sparkles" size={14} />
                Rule-based estimate
              </div>
              <div className="rent-result__range">
                {money(result.low)} — {money(result.high)}
                <small>/mo</small>
              </div>
              <p className="rent-result__reason">{result.reason}</p>

              <div className="calc">
                <div className="calc__title">How this is calculated</div>
                {result.breakdown.map((row) => (
                  <div className="calc__row" key={row.id}>
                    <div className="calc__what">
                      <span className="calc__label">{row.label}</span>
                      <span className="calc__note">{row.note}</span>
                    </div>
                    <div className={`calc__amount is-${row.kind}`}>{breakdownAmount(row)}</div>
                  </div>
                ))}
                <div className="calc__total">
                  <span>
                    Fair rent <small>rounded to nearest ₹500</small>
                  </span>
                  <strong>{money(result.mid)}/mo</strong>
                </div>
              </div>

              <div className="confidence">
                <div className="confidence__top">
                  <span>Prediction confidence</span>
                  <strong>
                    {result.confidenceLabel} — {result.confidence}%
                  </strong>
                </div>
                <div className="confidence__track">
                  <span style={{ width: `${result.confidence}%` }} />
                </div>
              </div>

              <div className="market">
                <div className="market__title">Market comparison</div>
                <MarketBar
                  label="Your property"
                  value={money(result.mid)}
                  width={result.marketWidths.yours}
                  tone="teal"
                />
                <MarketBar
                  label="Area average"
                  value={money(result.average)}
                  width={result.marketWidths.average}
                  tone="grey"
                />
                <MarketBar
                  label="Premium units"
                  value={money(result.premium)}
                  width={result.marketWidths.premium}
                  tone="soft"
                />
              </div>

              <p className="rent-result__note">
                <Icon name="shield" size={14} />
                Estimate only. Final pricing depends on negotiation and seasonality.
              </p>
            </div>
          ) : (
            <Card className="predict__placeholder">
              <div className="predict__placeholder-inner">
                <span className="predict__placeholder-icon">
                  <Icon name="chart" size={22} />
                </span>
                <h3>Fill in the details</h3>
                <p>
                  Every choice — locality, BHK, area, floor and amenities — applies its own
                  pricing rule.
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
