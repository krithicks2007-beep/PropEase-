/* ------------------------------------------------------------------
   Rule-based rent estimator for the "AI Rent Predictor" screen.

   No model and no training — every adjustment is a plain if / else
   rule, because the option space is small:
     • 4 BHK types            (base rent)
     • 6 Chennai localities   (% on base rent)
     • 6 amenities            (fixed monthly add-ons)
     • Area vs the BHK benchmark (₹ per extra / missing sq ft)
     • Floor band             (ground / standard / high / top)
------------------------------------------------------------------- */

export const BHK_OPTIONS = [1, 2, 3, 4]

export const LOCATIONS = [
  { id: 'velachery', label: 'Velachery, Chennai' },
  { id: 'adyar', label: 'Adyar, Chennai' },
  { id: 'anna-nagar', label: 'Anna Nagar, Chennai' },
  { id: 'thoraipakkam', label: 'Thoraipakkam (OMR), Chennai' },
  { id: 'sholinganallur', label: 'Sholinganallur, Chennai' },
  { id: 'tambaram', label: 'Tambaram, Chennai' },
]

export const AMENITIES = [
  { id: 'parking', label: 'Parking', emoji: '🚗' },
  { id: 'wifi', label: 'WiFi', emoji: '📶' },
  { id: 'gym', label: 'Gym', emoji: '🏋️' },
  { id: 'furnished', label: 'Furnished', emoji: '🛋️' },
  { id: 'ac', label: 'AC', emoji: '❄️' },
  { id: 'pool', label: 'Pool', emoji: '🏊' },
]

const inr = (value) => `₹${Number(value).toLocaleString('en-IN')}`
const roundTo = (value, step) => Math.round(value / step) * step

/* 1 — Base rent by BHK type */
function baseRentRule(bhk) {
  if (bhk === 1) return { amount: 11000, label: 'Base rent · 1 BHK', note: 'standard 1 BHK rate' }
  else if (bhk === 2) return { amount: 19000, label: 'Base rent · 2 BHK', note: 'standard 2 BHK rate' }
  else if (bhk === 3) return { amount: 26000, label: 'Base rent · 3 BHK', note: 'standard 3 BHK rate' }
  else if (bhk === 4) return { amount: 34000, label: 'Base rent · 4 BHK', note: 'standard 4 BHK rate' }
  else return { amount: 19000, label: 'Base rent', note: 'standard rate' }
}

/* 2 — Locality: premium localities add a % on the base rent, value localities subtract */
export function locationRule(location) {
  if (location === 'adyar') {
    return { place: 'Adyar', pct: 18, note: 'Premium locality' }
  } else if (location === 'anna-nagar') {
    return { place: 'Anna Nagar', pct: 12, note: 'Established premium locality' }
  } else if (location === 'thoraipakkam') {
    return { place: 'Thoraipakkam (OMR)', pct: 6, note: 'IT corridor demand' }
  } else if (location === 'sholinganallur') {
    return { place: 'Sholinganallur', pct: 2, note: 'Growing IT corridor' }
  } else if (location === 'tambaram') {
    return { place: 'Tambaram', pct: -14, note: 'Value locality' }
  } else if (location === 'velachery') {
    return { place: 'Velachery', pct: 0, note: 'Standard locality' }
  } else {
    return { place: 'your area', pct: 0, note: 'Standard locality' }
  }
}

/* 3 — Amenities: fixed monthly add-ons */
function amenityRule(id) {
  if (id === 'furnished') return { label: 'Furnished', amount: 2800 }
  else if (id === 'pool') return { label: 'Pool', amount: 1600 }
  else if (id === 'ac') return { label: 'AC', amount: 1200 }
  else if (id === 'parking') return { label: 'Parking', amount: 900 }
  else if (id === 'gym') return { label: 'Gym', amount: 800 }
  else if (id === 'wifi') return { label: 'WiFi', amount: 500 }
  else return { label: id, amount: 0 }
}

/* 4 — Area: compare with the BHK benchmark and charge per extra / missing sq ft */
function areaRule(bhk, rawArea) {
  const area = Number(rawArea)
  if (!rawArea || !Number.isFinite(area) || area <= 0) {
    return { amount: 0, label: 'Area · not provided', note: 'benchmark used' }
  }

  let benchmark = 950
  let ratePerSqft = 12
  if (bhk === 1) {
    benchmark = 600
    ratePerSqft = 14
  } else if (bhk === 2) {
    benchmark = 950
    ratePerSqft = 12
  } else if (bhk === 3) {
    benchmark = 1350
    ratePerSqft = 10
  } else if (bhk === 4) {
    benchmark = 1800
    ratePerSqft = 9
  }

  // Cap the adjustment so extreme inputs still give a realistic quote
  let difference = area - benchmark
  if (difference > benchmark * 0.4) difference = benchmark * 0.4
  else if (difference < -benchmark * 0.25) difference = -benchmark * 0.25

  const amount = roundTo(difference * ratePerSqft, 100)
  if (amount === 0) {
    return { amount: 0, label: `Area · ${area} sq ft`, note: 'matches the benchmark' }
  } else if (amount > 0) {
    return {
      amount,
      label: `Area · ${area} sq ft`,
      note: `+${roundTo(area - benchmark, 1)} sq ft vs benchmark`,
    }
  } else {
    return {
      amount,
      label: `Area · ${area} sq ft`,
      note: `−${roundTo(benchmark - area, 1)} sq ft vs benchmark`,
    }
  }
}

/* 5 — Floor band */
function floorRule(rawFloor) {
  const floor = Number(rawFloor)
  if (rawFloor === '' || rawFloor === null || rawFloor === undefined || !Number.isFinite(floor)) {
    return { amount: 0, label: 'Floor · not provided', note: 'no adjustment' }
  }
  if (floor <= 0) {
    return { amount: -600, label: 'Floor · ground', note: 'less privacy and light' }
  } else if (floor <= 3) {
    return { amount: 0, label: `Floor · ${floor}`, note: 'standard floor' }
  } else if (floor <= 7) {
    return { amount: 700, label: `Floor · ${floor}`, note: 'higher-floor premium' }
  } else {
    return { amount: 1200, label: `Floor · ${floor}`, note: 'top-floor / view premium' }
  }
}

/* Public entry point: applies every rule and returns the quote + working */
export function estimateRent({ location, bhk, area, floor, amenities = [] }) {
  const base = baseRentRule(bhk)
  const loc = locationRule(location)
  const locAmount = roundTo((base.amount * loc.pct) / 100, 100)
  const areaPart = areaRule(bhk, area)
  const floorPart = floorRule(floor)

  const chosen = AMENITIES.filter((item) => amenities.includes(item.id)).map((item) => ({
    ...item,
    ...amenityRule(item.id),
  }))
  const amenitiesTotal = chosen.reduce((sum, item) => sum + item.amount, 0)

  const subtotal = base.amount + locAmount + areaPart.amount + floorPart.amount + amenitiesTotal
  const mid = roundTo(subtotal, 500)

  // Quote band around the midpoint, plus the market comparison figures
  const low = roundTo(mid * 0.96, 500)
  const high = Math.max(low + 2000, roundTo(mid * 1.06, 500))
  const average = roundTo(mid * 0.9, 500)
  const premium = roundTo(mid * 1.24, 500)

  // Confidence grows with how completely the form is filled in
  let confidence = 84
  if (LOCATIONS.some((item) => item.id === location)) confidence += 5
  if (Number(area) > 0) confidence += 4
  if (chosen.length >= 3) confidence += 3
  if (String(floor ?? '').trim() !== '' && Number.isFinite(Number(floor))) confidence += 2
  const confidenceLabel = confidence >= 92 ? 'High' : confidence >= 86 ? 'Medium' : 'Low'

  const kindOf = (amount) => (amount > 0 ? 'up' : amount < 0 ? 'down' : 'flat')

  const breakdown = [
    {
      id: 'base',
      label: base.label,
      note: base.note,
      amount: base.amount,
      kind: 'base',
    },
    {
      id: 'location',
      label: `Location · ${loc.place}`,
      note:
        loc.pct === 0
          ? loc.note.toLowerCase()
          : `${loc.pct > 0 ? '+' : '−'}${Math.abs(loc.pct)}% · ${loc.note.toLowerCase()}`,
      amount: locAmount,
      kind: kindOf(locAmount),
    },
    {
      id: 'area',
      label: areaPart.label,
      note: areaPart.note,
      amount: areaPart.amount,
      kind: kindOf(areaPart.amount),
    },
    {
      id: 'floor',
      label: floorPart.label,
      note: floorPart.note,
      amount: floorPart.amount,
      kind: kindOf(floorPart.amount),
    },
    {
      id: 'amenities',
      label: `Amenities · ${chosen.length} selected`,
      note: chosen.length ? chosen.map((item) => item.label).join(', ') : 'none selected',
      amount: amenitiesTotal,
      kind: amenitiesTotal > 0 ? 'up' : 'flat',
    },
  ]

  const amenityPart = chosen.length
    ? `with ${chosen.length} selected amenit${chosen.length === 1 ? 'y' : 'ies'}`
    : 'with no extra amenities'
  const reason =
    `Rule-based quote for a ${bhk} BHK in ${loc.place} (${loc.note.toLowerCase()}) ${amenityPart}. ` +
    `The range is the fair negotiation band around the ${inr(mid)} midpoint.`

  // Bar widths for the market comparison, relative to the midpoint
  const marketWidths = {
    yours: 74,
    average: Math.max(24, Math.min(100, Math.round((74 * average) / mid))),
    premium: Math.max(30, Math.min(100, Math.round((74 * premium) / mid))),
  }

  return {
    mid,
    low,
    high,
    average,
    premium,
    confidence,
    confidenceLabel,
    breakdown,
    reason,
    marketWidths,
  }
}
