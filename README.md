# PropEase — Smart Property Management

A multi-screen React app for owners and tenants of rental properties: bookings and
earnings dashboard, AI-classified maintenance, AI rent predictor, lease assistant
chatbot, rent payment tracker with an AI late-payment flag, and support.

## Run locally

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # production bundle in dist/
npm run preview  # serve the production build on http://127.0.0.1:5173
```

> On this machine Node is portable and not on `PATH`:
> `$env:Path = "$env:LOCALAPPDATA\node-portable\node-v26.15.0-win-x64;$env:Path"` and call `npm.cmd`.

## Demo accounts

| Portal | Email | Password | Profile |
| --- | --- | --- | --- |
| Tenant | `tenant@demo.com` | `tenant123` | Rahul Sharma (RS) |
| Owner | `owner@demo.com` | `owner123` | Priya Mehta (PM) |

The login page has a Tenant/Owner switch that prefills the matching demo credentials,
plus clickable demo account cards. Sessions persist in `localStorage` (`propease.auth.v1`);
role routes are guarded and redirect to the correct portal.

## Routes

| Path | Screen |
| --- | --- |
| `/login` | Split mint/teal login page (role switch, validation, show/hide password) |
| `/owner` | **Owner home** — 4 portfolio summary tiles, "Arriving today" list, promo card, rent-status + recent-activity cards |
| `/owner/properties` | Property cards with tenancy summary |
| `/owner/bookings` | Bookings table + CSV export |
| `/owner/maintenance` | AI-tagged tickets with Approve / Decline / Mark done |
| `/owner/rent-predictor` | Rule-based rent estimator (BHK, locality, area, floor, amenities) with live-updating quote, step-by-step breakdown and market comparison |
| `/owner/payments` | Rent tracker with AI late flag + "Log payment" modal |
| `/owner/support` | Support channels + FAQ accordion |
| `/tenant` | **Tenant home** — 4 tenancy summary tiles, "Upcoming" list, promo card, payment-history + request cards |
| `/tenant/bookings` | Current home + booking history |
| `/tenant/maintenance` | Report an issue → AI ownership-urgency classifier |
| `/tenant/payments` | Payment history + "Pay rent" modal (method → processing → success) |
| `/tenant/lease-chat` | Lease assistant — topic chips + keyword matcher over tagged lease clauses; every answer carries a section chip and expandable exact clause |
| `/tenant/support` | Support channels + FAQ |

## Project structure

```
src/
  main.jsx, App.jsx            entry + routes
  styles/
    tokens.css                 design tokens (mint/teal palette, radii, shadows, Poppins)
    base.css                   resets, scroll container rules, utilities, animations
  context/AuthContext.jsx      login/logout, localStorage session
  routes/                      ProtectedRoute + OwnerLayout / TenantLayout
  data/mock.js                 all demo data, demo ACCOUNTS
  data/leaseFaq.js             14 tagged lease clauses, topic chips, matchFaq()
  lib/                         cx() class helper, downloadCsv() for report export,
                               rentEstimator.js (plain if/else rent rules, no model)
  components/
    layout/                    AppFrame (fixed-viewport shell), Sidebar, Topbar, UpgradeCard, CatArt
    ui/                        Button, Card, DataTable, Field, InfoRow, Modal, PageHeader,
                               PeriodPicker, Pill, Tag, Avatar, ListRow, PromoCard, StatCard,
                               Icon (+ BarChart kept in the kit)
  screens/
    login/                     LoginScreen
    owner/                     OwnerDashboard, OwnerProperties, OwnerBookings,
                               OwnerMaintenance, OwnerRentPredictor, OwnerPayments
    tenant/                    TenantDashboard, TenantBookings, TenantMaintenance,
                               TenantPayments, TenantChat
    shared/                    SupportScreen, Dashboard.css
```

Every component / screen lives in its own `.jsx` with its own `.css` file; shared
tokens and a small base sheet are the only global CSS. Each screen is a thin
composition of the reusable UI kit.

## Notable implementation details

- **Reference-styled home pages** (no bar chart): mint background, teal rounded frame, white
  active nav tab joined to the white content panel with curved connectors, four pastel KPI
  tiles, the "Arriving today" / "Upcoming" list rows with the palm/pink-stairs promo card,
  and two overview cards (`InfoRow` lists) below. Both home pages fit one 1440×900 screen.
  A `BarChart` component still exists in `components/ui/` if a chart is ever needed.
- **Sidebar promo card** features a hand-drawn shadow-cat SVG (`components/layout/CatArt.jsx`).
- **No cross-screen scroll leak**: `html, body, #root` are locked to the viewport,
  `.app-viewport` is `100dvh` with `overflow: hidden`, and only the `.page-scroll` region
  inside the white panel scrolls (`min-height: 0; overflow-y: auto; overscroll-behavior: contain`).
  Scroll position resets on route change. The login page is its own scroll container.
- **AI features** use no trained models:
  - **Lease assistant** (`TenantChat.jsx` + `data/leaseFaq.js`): 14 tagged clauses for
    3B, Sunrise Apartments. Topic chips look an entry up by id; typed questions go through
    `matchFaq()` (whole-word + stem + phrase keyword scoring, ties broken by earliest
    match, threshold fallback to "contact your owner"). Each answer shows a citation chip
    with an expandable exact clause, followed by related follow-up chips + "All topics".
  - **Maintenance classifier** is keyword-based in `TenantMaintenance.jsx`.
- **Rule-based rent estimator** in `lib/rentEstimator.js` (plain `if / else` rules, no
  model training). It prices 1–4 BHK from a base rent, applies a locality % (Velachery 0,
  Adyar +18, Anna Nagar +12, Thoraipakkam +6, Sholinganallur +2, Tambaram −14), adds fixed
  amenity charges, adjusts for area vs. a per-BHK benchmark and for floor band, then rounds
  to ₹500. The quote, range, confidence and "How this is calculated" breakdown in
  `OwnerRentPredictor.jsx` re-run the rules live whenever any choice changes.
- **Downloads** (bookings export, home report/statement) generate real CSV files via `Blob`.
- Currency is INR (₹) and typography is Poppins (Google Fonts).
