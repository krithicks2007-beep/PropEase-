/* ------------------------------------------------------------------
   Lease FAQ — the lease assistant's knowledge base.

   Each entry is one clause of the demo lease for 3B, Sunrise Apartments:
     • label / question  → shown on the topic chip and as the tenant's bubble
     • keywords          → words & phrases matched against typed questions
     • answer / quote    → plain-English answer + the exact clause text
     • followUps         → related topics offered as chips after the answer

   Clicking a chip looks the entry up by id (no guessing). Typed questions
   go through matchFaq(), a small weighted keyword scorer. No model needed.
------------------------------------------------------------------- */

export const LEASE_FAQ = {
  rent: {
    id: 'rent',
    label: 'Rent & due date',
    question: 'How much rent do I pay and when?',
    keywords: [
      'rent',
      'rental',
      'monthly rent',
      'rent amount',
      'how much rent',
      'rent payment',
      'due date',
    ],
    section: '2.1',
    sectionTitle: 'Rent & due date',
    answer:
      'Your monthly rent is ₹18,000, payable on or before the 5th of every month by bank transfer.',
    quote:
      'The Tenant shall pay a monthly rent of ₹18,000, payable on or before the fifth (5th) day of each calendar month by electronic bank transfer to the account nominated by the Property Owner.',
    followUps: ['latefee', 'deposit'],
  },

  deposit: {
    id: 'deposit',
    label: 'Security deposit',
    question: 'Is my deposit refundable?',
    keywords: [
      'deposit',
      'deposits',
      'refund',
      'refundable',
      'refunded',
      'advance',
      'security',
      'deduction',
      'deductions',
      'deduct',
      'deducted',
      'caution',
      'money back',
    ],
    section: '10',
    sectionTitle: 'Security deposit',
    answer:
      'Yes. Your ₹54,000 security deposit is refundable within 30 days of vacating, after any deductions for damages or unpaid dues.',
    quote:
      'The Security Deposit of ₹54,000 shall be refunded to the Tenant within thirty (30) days from the date of vacating the premises, after deducting any outstanding rent, utility dues or the cost of repairing damage beyond normal wear and tear.',
    followUps: ['notice', 'moveout'],
  },

  notice: {
    id: 'notice',
    label: 'Notice period',
    question: 'What is my notice period?',
    keywords: [
      'notice',
      'notice period',
      'vacate',
      'leave',
      'leaving',
      'move out',
      'moving out',
      'terminate',
      'termination',
      'exit',
      'shift out',
      'shifting',
      'end the lease',
      'end my lease',
    ],
    section: '7.1',
    sectionTitle: 'Notice to vacate',
    answer:
      'Your lease requires 2 months’ written notice before vacating. The notice must be sent by email or letter and acknowledged by the owner to be valid.',
    quote:
      'Either party may terminate this Lease by giving the other party two (2) months’ prior written notice. Such notice shall be sent by email or registered letter and shall be valid only upon written acknowledgement by the other party.',
    followUps: ['deposit', 'lockin'],
  },

  pets: {
    id: 'pets',
    label: 'Pets',
    question: 'Can I keep a pet in my flat?',
    keywords: [
      'pet',
      'pets',
      'dog',
      'dogs',
      'puppy',
      'puppies',
      'cat',
      'cats',
      'kitten',
      'kittens',
      'animal',
      'animals',
      'bird',
      'birds',
      'pets allowed',
    ],
    section: '4.2',
    sectionTitle: 'Pets',
    answer:
      'No. Pets are not allowed without prior written consent from the owner. You would need Priya Mehta’s written approval before bringing any pet.',
    quote:
      'No pets or animals of any kind are permitted on the premises without prior written consent from the Property Owner.',
    followUps: ['guests', 'sublet'],
  },

  sublet: {
    id: 'sublet',
    label: 'Sublet',
    question: 'Can I sublet my room?',
    keywords: [
      'sublet',
      'sublets',
      'subletting',
      'sublease',
      'sub let',
      'roommate',
      'roommates',
      'flatmate',
      'flatmates',
      'share',
      'sharing',
      'rent out',
      'airbnb',
      'paying guest',
    ],
    section: '4',
    sectionTitle: 'Subletting',
    answer:
      'No. Subletting is not permitted without prior written consent from the owner. You would need Priya Mehta’s approval in writing before sharing the flat.',
    quote:
      'The Tenant shall not sublet, assign or part with possession of the premises or any part thereof without the prior written consent of the Property Owner.',
    followUps: ['guests', 'pets'],
  },

  repairs: {
    id: 'repairs',
    label: 'Repairs & AC',
    question: 'Who pays for a broken AC?',
    keywords: [
      'repair',
      'repairs',
      'broken',
      'breakdown',
      'fix',
      'fixing',
      'ac',
      'air conditioner',
      'air conditioning',
      'appliance',
      'appliances',
      'plumber',
      'plumbing',
      'electrician',
      'electrical',
      'leak',
      'leaks',
      'leaking',
      'leakage',
      'fan',
      'geyser',
      'faulty',
      'not working',
      'maintenance',
      'servicing',
    ],
    section: '8',
    sectionTitle: 'Repairs & maintenance',
    answer:
      'Structural and major repairs are the owner’s responsibility. Routine upkeep and consumables — like AC servicing or changing a bulb — are the tenant’s. For a major fault, log a maintenance request so it can be classified and routed.',
    quote:
      'The Property Owner shall be responsible for major structural repairs, including the building structure, roof, plumbing lines, electrical wiring and built-in fittings. The Tenant shall be responsible for day-to-day upkeep, minor repairs, servicing of appliances and consumables.',
    followUps: ['utilities', 'ownerentry'],
  },

  latefee: {
    id: 'latefee',
    label: 'Late fee',
    question: 'What if I pay my rent late?',
    keywords: [
      'late',
      'late fee',
      'late payment',
      'rent late',
      'pay late',
      'paying late',
      'penalty',
      'delay',
      'delayed',
      'overdue',
      'rent due',
      'due',
      'interest',
      'fine',
      'bounce',
    ],
    section: '2.2',
    sectionTitle: 'Late payment',
    answer:
      'Rent is due by the 5th of every month. If it is late, a late fee of ₹500 plus ₹100 per day applies until the payment is received.',
    quote:
      'Rent shall be paid on or before the fifth (5th) day of each calendar month. Any payment received after the due date shall attract a late fee of ₹500 plus ₹100 for each day of delay until the date of receipt.',
    followUps: ['rent', 'deposit'],
  },

  guests: {
    id: 'guests',
    label: 'Guests',
    question: 'Can friends or family stay with me?',
    keywords: [
      'guest',
      'guests',
      'friend',
      'friends',
      'family',
      'relative',
      'relatives',
      'visitor',
      'visitors',
      'visit',
      'visiting',
      'overnight',
      'stay',
      'staying',
      'sleep over',
    ],
    section: '5.3',
    sectionTitle: 'Guests & occupancy',
    answer:
      'Guests may stay up to 7 consecutive days without prior notice. Longer stays need written approval from the owner.',
    quote:
      'Guests of the Tenant may stay on the premises for a period not exceeding seven (7) consecutive days without prior intimation to the Property Owner. Any stay exceeding seven (7) days shall require the prior written consent of the Property Owner.',
    followUps: ['sublet', 'parking'],
  },

  lockin: {
    id: 'lockin',
    label: 'Lock-in period',
    question: 'What happens if I leave during the lock-in period?',
    keywords: [
      'lock in',
      'lockin',
      'break lease',
      'break the lease',
      'breaking the lease',
      'early exit',
      'leave early',
      'leaving early',
      'before six months',
      'before 6 months',
      'six month',
      '6 month',
    ],
    section: '7.2',
    sectionTitle: 'Lock-in period',
    answer:
      'The lease has a 6-month lock-in. If you leave before it ends, you must pay the rent for the remaining lock-in months, along with the 2-month notice.',
    quote:
      'The first six (6) months of this Lease shall constitute a lock-in period. If the Tenant vacates the premises before the expiry of the lock-in period, the Tenant shall be liable to pay the rent for the balance lock-in period together with the notice period specified in Clause 7.1.',
    followUps: ['escalation', 'deposit'],
  },

  escalation: {
    id: 'escalation',
    label: 'Rent increase',
    question: 'Will my rent increase if I renew?',
    keywords: [
      'increase',
      'increases',
      'increment',
      'hike',
      'escalation',
      'revise',
      'revision',
      'renew',
      'renewal',
      'extend',
      'extension',
      'rent increase',
      'raise',
    ],
    section: '3.2',
    sectionTitle: 'Renewal & escalation',
    answer:
      'On renewal, the rent can go up by up to 8% per year. The lease is renewed for 11 months at a time by mutual written agreement.',
    quote:
      'This Lease may be renewed for a further period of eleven (11) months by mutual written agreement. The monthly rent may be revised by up to eight per cent (8%) over the then-prevailing rent at each renewal.',
    followUps: ['lockin', 'notice'],
  },

  utilities: {
    id: 'utilities',
    label: 'Utilities & society',
    question: 'Which bills do I have to pay?',
    keywords: [
      'bill',
      'bills',
      'electricity',
      'electric',
      'power',
      'water',
      'wifi',
      'wi fi',
      'internet',
      'society',
      'maintenance charge',
      'maintenance charges',
      'society maintenance',
      'utilities',
      'utility',
      'gas',
      'charges',
      'property tax',
    ],
    section: '6',
    sectionTitle: 'Utilities & outgoings',
    answer:
      'You pay electricity, water and internet as per actual usage, plus society maintenance of ₹1,500 per month. The owner pays property tax and building insurance.',
    quote:
      'The Tenant shall pay all charges for electricity, water and internet consumption as per actual meter readings, together with society maintenance charges of ₹1,500 per month. The Property Owner shall pay property tax and building insurance.',
    followUps: ['repairs', 'parking'],
  },

  parking: {
    id: 'parking',
    label: 'Parking',
    question: 'Is a parking spot included?',
    keywords: [
      'parking',
      'park',
      'car',
      'cars',
      'bike',
      'bikes',
      'vehicle',
      'two wheeler',
      'four wheeler',
      'garage',
      'parking spot',
    ],
    section: '5.4',
    sectionTitle: 'Parking',
    answer:
      'Yes — one covered two-wheeler parking slot is allotted with the flat. Four-wheeler parking depends on availability in the society.',
    quote:
      'One covered parking space for a two-wheeler is allotted to the Tenant. Parking for a four-wheeler is subject to availability and the rules of the Residents’ Welfare Society.',
    followUps: ['guests', 'utilities'],
  },

  moveout: {
    id: 'moveout',
    label: 'Move-out & painting',
    question: 'Do I need to paint before moving out?',
    keywords: [
      'paint',
      'paints',
      'painting',
      'repaint',
      'repainting',
      'whitewash',
      'clean',
      'cleaning',
      'handover',
      'hand over',
      'move out',
      'moving out',
      'vacating',
      'damage',
      'damages',
      'checklist',
      'keys',
    ],
    section: '10.2',
    sectionTitle: 'Handover of premises',
    answer:
      'Yes — the flat must be clean and in the same condition as received, apart from normal wear and tear. Any damage beyond that, including painting if needed, is charged from the deposit.',
    quote:
      'Upon vacating, the Tenant shall clean the premises and hand over all keys, access cards and remote controls. The cost of repainting or restoring any damage beyond normal wear and tear may be deducted from the Security Deposit.',
    followUps: ['deposit', 'ownerentry'],
  },

  ownerentry: {
    id: 'ownerentry',
    label: 'Owner visits',
    question: 'Can the owner enter my flat anytime?',
    keywords: [
      'enter',
      'entry',
      'entering',
      'visit',
      'visits',
      'visiting',
      'inspection',
      'inspect',
      'landlord',
      'owner come',
      'privacy',
      'come inside',
      'check the flat',
    ],
    section: '9',
    sectionTitle: 'Owner’s right of entry',
    answer:
      'No. The owner must give at least 24 hours’ written notice before entering for an inspection or repair, except in an emergency.',
    quote:
      'The Property Owner or an authorised representative may enter the premises for inspection or repairs after giving the Tenant at least twenty-four (24) hours’ prior written notice, except in case of an emergency threatening life or property.',
    followUps: ['repairs', 'notice'],
  },
}

/* Chips shown when the chat opens and after a fallback */
export const START_CHIPS = ['deposit', 'notice', 'pets', 'sublet', 'repairs', 'latefee']

/* Every topic, used by the “All topics” chip */
export const ALL_CHIPS = Object.keys(LEASE_FAQ)

/* ------------------------------------------------------------------
   matchFaq(text) → best matching entry, or null when nothing fits.

   Scoring:
     • single keyword found as a whole word     → +2
     • single keyword found as a stem prefix    → +1.5  (dogs → dog, refundable → refund)
     • multi-word phrase found in the sentence  → +3
   Ties are broken by whichever keyword appears earliest in the question.
   Anything under the threshold returns null → the bot shows its fallback.
------------------------------------------------------------------- */
const THRESHOLD = 1.5

function normalise(raw) {
  return String(raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export function matchFaq(raw) {
  const text = normalise(raw)
  if (!text) return null

  const tokens = [...text.matchAll(/[a-z0-9]+/g)].map((match) => ({
    word: match[0],
    pos: match.index,
  }))

  let best = null

  for (const entry of Object.values(LEASE_FAQ)) {
    let score = 0
    let earliest = Infinity

    for (const keyword of entry.keywords) {
      if (keyword.includes(' ')) {
        const at = text.indexOf(keyword)
        if (at !== -1) {
          score += 3
          earliest = Math.min(earliest, at)
        }
        continue
      }

      for (const token of tokens) {
        const exact = token.word === keyword
        const stem =
          !exact &&
          keyword.length >= 4 &&
          token.word.length > keyword.length &&
          token.word.startsWith(keyword)

        if (exact || stem) {
          score += exact ? 2 : 1.5
          earliest = Math.min(earliest, token.pos)
          break
        }
      }
    }

    if (score < THRESHOLD) continue

    if (
      !best ||
      score > best.score ||
      (score === best.score && earliest < best.earliest)
    ) {
      best = { entry, score, earliest }
    }
  }

  return best ? best.entry : null
}
