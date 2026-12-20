/* ------------------------------------------------------------------
   Maintenance classifier — keyword scoring, no trained model.

   classifyIssue(text) → { category, severity, eta, action }

   How it classifies:
     1. An emergency phrase (gas leak, sparks, flooding, collapse…)
        always wins and sets severity 'Emergency'.
     2. Otherwise every category scores the number of keyword hits and
        the highest score wins; ties go to the category listed first
        (so "the AC is broken" is Appliance, not Structural).
     3. Severity is then derived from the category + urgency words.
------------------------------------------------------------------- */

const CATEGORY_RULES = [
  {
    category: 'Appliance',
    pattern:
      /\b(ac|a\/c|air[ -]?conditioner|air[ -]?conditioning|fridge|refrigerator|washing[ -]?machine|washer|geyser|water[ -]?heater|microwave|oven|dishwasher|chimney|fan|appliance|appliances|tv|television)\b/g,
  },
  {
    category: 'Plumbing',
    pattern:
      /\b(leak\w*|water|pipe|pipes|tap|taps|drip\w*|drain\w*|flush\w*|seep\w*|seepage|damp\w*|toilet|shower\w*|plumb\w*)\b/g,
  },
  {
    category: 'Electrical',
    pattern:
      /\b(light|lights|switch|switches|wire|wires|wiring|electric\w*|socket|sockets|plug|plugs|short|circuit|inverter|breaker|mcb|meter|voltage)\b/g,
  },
  {
    category: 'Structural',
    pattern:
      /\b(lock|locks|door|doors|window|windows|ceiling|ceilings|wall|walls|floor|flooring|roof|crack\w*|grill|grills|railing|railings|stairs|mould|mold|cabinet|cabinets|wardrobe)\b/g,
  },
]

const EMERGENCY_PATTERN =
  /\b(gas leak\w*|gas smell\w*|smell\w* (?:of |like )?gas|lpg leak\w*|smoke|smoking|spark\w*|fire|flames?|burning smell\w*|electrocut\w*|live wire|shock\w*|ceiling (?:is )?(?:about to )?collaps\w*|collapsing|flood\w*|burst pipe|sewage overflow\w*|tree fell)\b/

const EMERGENCY_ACTIONS = {
  Appliance:
    'Emergency: switch off the appliance at the plug, keep everyone away and call a technician immediately.',
  Plumbing:
    'Emergency: shut off the main water valve, move valuables clear and call an emergency plumber now.',
  Electrical:
    'Emergency: switch off the main breaker, keep everyone away from the outlet and call an electrician immediately.',
  Structural:
    'Emergency: keep everyone clear of the area and call an emergency carpenter or society security now.',
  Other:
    'Emergency: make the area safe and contact the owner or emergency services immediately.',
}

function resolveCategory(value) {
  let bestCategory = 'Other'
  let bestScore = 0

  for (const rule of CATEGORY_RULES) {
    const hits = (value.match(rule.pattern) || []).length
    if (hits > bestScore) {
      bestScore = hits
      bestCategory = rule.category
    }
  }

  return bestCategory
}

export function classifyIssue(raw) {
  const value = String(raw || '').toLowerCase().replace(/\s+/g, ' ').trim()
  const category = resolveCategory(value)

  if (EMERGENCY_PATTERN.test(value)) {
    return {
      category,
      severity: 'Emergency',
      eta: '~4 hrs',
      action: EMERGENCY_ACTIONS[category],
    }
  }

  if (category === 'Plumbing') {
    const severe = /\b(leak\w*|ceiling|seep\w*|burst|overflow\w*|no water|drain\w* back)\b/.test(value)
    return severe
      ? {
          category,
          severity: 'High',
          eta: '~2 days',
          action:
            'Call a licensed plumber within 24 hours. Ceiling leaks can cause structural damage if left unaddressed.',
        }
      : {
          category,
          severity: 'Medium',
          eta: '~2 days',
          action:
            'Book a plumber within 2 days and keep the area dry until the fitting has been checked.',
        }
  }

  if (category === 'Appliance') {
    return {
      category,
      severity: 'Medium',
      eta: '~3 days',
      action:
        'Book an appliance technician within 3 days and check whether the unit is still under warranty.',
    }
  }

  if (category === 'Electrical') {
    const dangerous = /\b(exposed|bare|short|spark\w*|burn\w*|shock\w*|breaker|mcb|whole house|no power)\b/.test(value)
    return dangerous
      ? {
          category,
          severity: 'High',
          eta: '~1 day',
          action:
            'Call a licensed electrician today and keep the circuit switched off until it has been repaired.',
        }
      : {
          category,
          severity: 'Medium',
          eta: '~3 days',
          action:
            'Schedule a licensed electrician within 3 days and avoid using the circuit until it has been checked.',
        }
  }

  if (category === 'Structural') {
    const security = /\b(lock|locks|door|doors|window|windows|ceiling|ceilings|roof|crack\w*|railing|railings|stairs)\b/.test(value)
    return security
      ? {
          category,
          severity: 'High',
          eta: '~1 day',
          action:
            'Arrange a carpenter or locksmith today — this is a security and safety risk.',
        }
      : {
          category,
          severity: 'Medium',
          eta: '~2 days',
          action: 'Arrange a carpenter or handyman within 2 days to inspect and repair it.',
        }
  }

  return {
    category: 'Other',
    severity: 'Low',
    eta: '~5 days',
    action: 'Review the issue with the owner and assign the right vendor.',
  }
}
