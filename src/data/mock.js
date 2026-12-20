/* ------------------------------------------------------------------
   Demo data for PropEase.
   Everything here is mocked so the UI can be explored without a
   backend. Swap these out for API calls when the FastAPI layer is ready.
------------------------------------------------------------------ */

export const ACCOUNTS = {
  'owner@demo.com': {
    email: 'owner@demo.com',
    password: 'owner123',
    role: 'owner',
    name: 'Priya Mehta',
    initials: 'PM',
    portal: 'Owner portal',
  },
  'tenant@demo.com': {
    email: 'tenant@demo.com',
    password: 'tenant123',
    role: 'tenant',
    name: 'Rahul Sharma',
    initials: 'RS',
    portal: 'Tenant portal',
  },
}

export const CHART_DAYS = Array.from({ length: 14 }, (_, i) => String(i + 1))

export const ownerEarnings = [
  1800, 2350, 2900, 1500, 2450, 1650, 1200, 2100, 1894.83, 1600, 1400, 2500, 1900, 1450,
]

export const tenantSpend = [
  520, 680, 740, 420, 610, 380, 300, 540, 470, 350, 420, 610, 500, 430,
]

export const arrivals = [
  {
    id: 'arr-1',
    title: 'Sunrise apartment',
    sub: '3 nights',
    guest: 'Rahul Sharma',
    initials: 'RS',
    status: 'Approved',
    statusTone: 'mint',
    amount: '₹5,800',
    meta: 'March 6, at 12:00',
    emoji: '🏠',
    tone: 'mint',
  },
  {
    id: 'arr-2',
    title: 'Green View residency',
    sub: '1 night',
    guest: 'Ananya Rajan',
    initials: 'AR',
    status: 'Pending',
    statusTone: 'yellow',
    amount: '₹1,200',
    meta: 'March 6, at 22:00',
    emoji: '🏊',
    tone: 'blue',
  },
  {
    id: 'arr-3',
    title: 'Palm Grove studio',
    sub: '10 nights',
    guest: 'Karthik Nair',
    initials: 'KN',
    status: 'Approved',
    statusTone: 'mint',
    amount: '₹3,844',
    meta: 'March 6, at 14:00',
    emoji: '🛋️',
    tone: 'pink',
  },
]

export const upcoming = [
  {
    id: 'up-1',
    title: 'March rent',
    sub: 'Due in 4 days',
    guest: 'Priya Mehta',
    initials: 'PM',
    status: 'Pending',
    statusTone: 'yellow',
    amount: '₹18,000',
    meta: 'March 6, at 12:00',
    emoji: '🏠',
    tone: 'mint',
  },
  {
    id: 'up-2',
    title: 'Water bill',
    sub: 'Split with owner',
    guest: 'Priya Mehta',
    initials: 'PM',
    status: 'Paid',
    statusTone: 'mint',
    amount: '₹450',
    meta: 'March 4, at 09:00',
    emoji: '💧',
    tone: 'blue',
  },
  {
    id: 'up-3',
    title: 'WiFi renewal',
    sub: 'Monthly plan',
    guest: 'Priya Mehta',
    initials: 'PM',
    status: 'Paid',
    statusTone: 'mint',
    amount: '₹799',
    meta: 'March 2, at 18:00',
    emoji: '📶',
    tone: 'pink',
  },
]

export const ownerActivity = [
  {
    id: 'act-1',
    icon: 'card',
    tone: 'blue',
    title: '₹22,000 rent received from Ananya Rajan',
    sub: 'Yesterday · 12A Green View',
  },
  {
    id: 'act-2',
    icon: 'alert',
    tone: 'red',
    title: 'Water leak reported at 3B Sunrise',
    sub: 'Yesterday · plumber suggested in 24 hrs',
  },
  {
    id: 'act-3',
    icon: 'check',
    tone: 'mint',
    title: 'Rahul Sharma’s booking was approved',
    sub: '2 days ago · Sunrise apartment, 3 nights',
  },
]

export const properties = [
  {
    id: 'p-1',
    name: '3B, Sunrise Apartments',
    city: 'Velachery, Chennai',
    tenant: 'Rahul Sharma',
    rent: '₹18,000',
    lease: 'Dec 2026',
    tickets: 2,
    tone: 'mint',
  },
  {
    id: 'p-2',
    name: '12A, Green View Residency',
    city: 'Anna Nagar, Chennai',
    tenant: 'Ananya Rajan',
    rent: '₹22,000',
    lease: 'Jun 2025',
    tickets: 2,
    tone: 'blue',
  },
  {
    id: 'p-3',
    name: '7, Palm Grove Colony',
    city: 'Tambaram, Chennai',
    tenant: 'Karthik Nair',
    rent: '₹14,000',
    lease: 'Mar 2026',
    tickets: 1,
    tone: 'pink',
  },
]

export const ownerBookings = [
  {
    id: 'BK-1042',
    guest: 'Rahul Sharma',
    initials: 'RS',
    property: '3B, Sunrise Apartments',
    checkIn: 'Mar 1',
    checkOut: 'Mar 4',
    nights: 3,
    amount: '₹5,800',
    status: 'Approved',
    statusTone: 'mint',
  },
  {
    id: 'BK-1041',
    guest: 'Ananya Rajan',
    initials: 'AR',
    property: '12A, Green View Residency',
    checkIn: 'Mar 6',
    checkOut: 'Mar 7',
    nights: 1,
    amount: '₹1,200',
    status: 'Pending',
    statusTone: 'yellow',
  },
  {
    id: 'BK-1040',
    guest: 'Karthik Nair',
    initials: 'KN',
    property: '7, Palm Grove Colony',
    checkIn: 'Mar 6',
    checkOut: 'Mar 16',
    nights: 10,
    amount: '₹3,844',
    status: 'Approved',
    statusTone: 'mint',
  },
  {
    id: 'BK-1039',
    guest: 'Meera Iyer',
    initials: 'MI',
    property: '3B, Sunrise Apartments',
    checkIn: 'Feb 24',
    checkOut: 'Feb 27',
    nights: 3,
    amount: '₹5,200',
    status: 'Completed',
    statusTone: 'grey',
  },
]

export const tenantBookings = [
  {
    id: 'TB-2201',
    property: '3B, Sunrise Apartments',
    city: 'Velachery, Chennai',
    from: 'Jan 1, 2025',
    to: 'Dec 31, 2026',
    nights: '12 months',
    amount: '₹18,000 / mo',
    status: 'Active',
    statusTone: 'mint',
  },
  {
    id: 'TB-1980',
    property: '2A, Lake Side Homes',
    city: 'Adyar, Chennai',
    from: 'Feb 1, 2024',
    to: 'Dec 31, 2024',
    nights: '11 months',
    amount: '₹15,500 / mo',
    status: 'Completed',
    statusTone: 'grey',
  },
]

export const ownerTickets = [
  {
    id: 'TKT-004',
    tenant: 'Rahul Sharma',
    initials: 'RS',
    property: '3B Sunrise',
    issue: 'Water leaking from bathroom ceiling',
    category: 'Plumbing',
    severity: 'High',
    action: 'Call a licensed plumber within 24 hrs',
    status: 'Open',
  },
  {
    id: 'TKT-003',
    tenant: 'Ananya Rajan',
    initials: 'AR',
    property: '12A Green View',
    issue: 'Main door lock is broken',
    category: 'Structural',
    severity: 'High',
    action: 'Security risk — replace the lock today',
    status: 'Open',
  },
  {
    id: 'TKT-002',
    tenant: 'Rahul Sharma',
    initials: 'RS',
    property: '3B Sunrise',
    issue: 'Living room light switch not working',
    category: 'Electrical',
    severity: 'Low',
    action: 'Schedule an electrician in 3–5 days',
    status: 'In Progress',
  },
  {
    id: 'TKT-001',
    tenant: 'Karthik Nair',
    initials: 'KN',
    property: '7 Palm Grove',
    issue: 'Ceiling fan making noise',
    category: 'Appliance',
    severity: 'Low',
    action: 'Lubricate or tighten the blades',
    status: 'Resolved',
  },
]

export const tenantTickets = [
  {
    id: 'TKT-004',
    property: '3B, Sunrise Apartments',
    issue: 'Water leaking from bathroom ceiling',
    category: 'Plumbing',
    severity: 'High',
    action: 'Plumber assigned — visit expected within 24 hrs',
    date: 'Mar 18',
    status: 'Open',
  },
  {
    id: 'TKT-002',
    property: '3B, Sunrise Apartments',
    issue: 'Living room light switch not working',
    category: 'Electrical',
    severity: 'Low',
    action: 'Electrician scheduled for Friday',
    date: 'Mar 15',
    status: 'In Progress',
  },
  {
    id: 'TKT-001',
    property: '3B, Sunrise Apartments',
    issue: 'Kitchen tap dripping constantly',
    category: 'Plumbing',
    severity: 'Medium',
    action: 'Washer replaced — closed',
    date: 'Feb 28',
    status: 'Resolved',
  },
]

export const ownerPayments = [
  {
    id: 'PAY-1',
    tenant: 'Rahul Sharma',
    initials: 'RS',
    property: '3B Sunrise Apartments',
    rent: '₹18,000',
    due: 'Jan 5',
    paid: '—',
    status: 'Upcoming',
    tone: 'yellow',
  },
  {
    id: 'PAY-2',
    tenant: 'Ananya Rajan',
    initials: 'AR',
    property: '12A Green View',
    rent: '₹22,000',
    due: 'Dec 5',
    paid: 'Dec 4, 2024',
    status: 'Paid',
    tone: 'mint',
  },
  {
    id: 'PAY-3',
    tenant: 'Karthik Nair',
    initials: 'KN',
    property: '7 Palm Grove',
    rent: '₹14,000',
    due: 'Dec 5',
    paid: 'Dec 5, 2024',
    status: 'Paid',
    tone: 'mint',
  },
]

export const tenantPayments = [
  {
    id: 'TP-1',
    month: 'December 2024',
    amount: '₹18,000',
    paidOn: 'Dec 4, 2024',
    status: 'Paid on time',
    tone: 'mint',
  },
  {
    id: 'TP-2',
    month: 'November 2024',
    amount: '₹18,000',
    paidOn: 'Nov 3, 2024',
    status: 'Paid on time',
    tone: 'mint',
  },
  {
    id: 'TP-3',
    month: 'October 2024',
    amount: '₹18,000',
    paidOn: 'Oct 9, 2024',
    status: 'Late by 4 days',
    tone: 'yellow',
  },
  {
    id: 'TP-4',
    month: 'September 2024',
    amount: '₹18,000',
    paidOn: 'Sep 5, 2024',
    status: 'Paid on time',
    tone: 'mint',
  },
  {
    id: 'TP-5',
    month: 'August 2024',
    amount: '₹18,000',
    paidOn: 'Aug 5, 2024',
    status: 'Paid on time',
    tone: 'mint',
  },
]

export const leaseFacts = [
  { label: 'Monthly rent', value: '₹18,000' },
  { label: 'Security deposit', value: '₹54,000' },
  { label: 'Lease ends', value: 'Dec 2026' },
  { label: 'Notice period', value: '2 months' },
]
