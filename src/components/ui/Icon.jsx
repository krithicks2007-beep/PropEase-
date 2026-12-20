const icons = {
  home: (
    <>
      <path d="M3 9.6 12 3l9 6.6V20a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 20V9.6Z" />
      <path d="M9.2 21.6v-7.4h5.6v7.4" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2.2" />
      <path d="M9 7h1.4M13.6 7H15M9 11h1.4M13.6 11H15M9 15h1.4M13.6 15H15M10 21v-3.4h4V21" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7.2" height="7.2" rx="1.6" />
      <rect x="13.8" y="3" width="7.2" height="7.2" rx="1.6" />
      <rect x="3" y="13.8" width="7.2" height="7.2" rx="1.6" />
      <rect x="13.8" y="13.8" width="7.2" height="7.2" rx="1.6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4.8" width="18" height="16.2" rx="3" />
      <path d="M8 3v3.6M16 3v3.6M3 9.6h18" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15.5" r="4.5" />
      <path d="m11.3 12.2 8-8M16.5 7l2.2 2.2M14 9.5l2.2 2.2" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a6 6 0 0 1-7.9 7.9l-6.8 6.8a2.1 2.1 0 0 1-3-3l6.8-6.8a6 6 0 0 1 7.9-7.9l-3.1 3.1Z" />
  ),
  chart: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-6M22 20H2" />
    </>
  ),
  card: (
    <>
      <rect x="2.2" y="5" width="19.6" height="14" rx="2.6" />
      <path d="M2.2 9.8h19.6M6 15.4h3.6" />
    </>
  ),
  chat: (
    <path d="M20.5 11.4a8.2 8.2 0 0 1-8.8 8.1 8.5 8.5 0 0 1-3.7-.9L3.2 20.6l1.9-4.7a8.2 8.2 0 1 1 15.4-4.5Z" />
  ),
  support: (
    <>
      <circle cx="12" cy="12" r="9.4" />
      <circle cx="12" cy="12" r="3.8" />
      <path d="m5.4 5.4 3.9 3.9m5.4 5.4 3.9 3.9M5.4 18.6l3.9-3.9m5.4-5.4 3.9-3.9" />
    </>
  ),
  logout: (
    <>
      <path d="M9.4 21H5.2a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4.2" />
      <path d="m16 16.6 4.6-4.6L16 7.4M20.6 12H9.2" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m16.4 16.4 4.4 4.4" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8.4a6 6 0 0 0-12 0c0 6.6-2.6 8.4-2.6 8.4h17.2S18 15 18 8.4" />
      <path d="M13.7 20.6a2 2 0 0 1-3.4 0" />
    </>
  ),
  download: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m7 10 5 5 5-5M12 15V3" />
    </>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  arrowRight: (
    <>
      <path d="M4 12h15.4" />
      <path d="m14 6.6 5.4 5.4-5.4 5.4" />
    </>
  ),
  dots: (
    <>
      <circle cx="12" cy="5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="19" r="1.5" fill="currentColor" stroke="none" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  pin: (
    <>
      <path d="M12 21.2s7-6.2 7-11.2a7 7 0 1 0-14 0c0 5 7 11.2 7 11.2Z" />
      <circle cx="12" cy="9.8" r="2.6" />
    </>
  ),
  users: (
    <>
      <path d="M16.6 21v-2a4 4 0 0 0-4-4H5.4a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22.6 21v-2a4 4 0 0 0-3-3.9M16.4 3.2a4 4 0 0 1 0 7.6" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.9 4.6 4.6 1.9-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z" />
      <path d="m19 15 .9 2.1 2.1.9-2.1.9L19 21l-.9-2.1-2.1-.9 2.1-.9L19 15Z" />
    </>
  ),
  lock: (
    <>
      <rect x="4.2" y="10.4" width="15.6" height="10.6" rx="2.4" />
      <path d="M8 10.4V7.6a4 4 0 0 1 8 0v2.8" />
    </>
  ),
  mail: (
    <>
      <rect x="2.6" y="4.8" width="18.8" height="14.4" rx="2.6" />
      <path d="m3.4 6.4 8.6 6.4 8.6-6.4" />
    </>
  ),
  eye: (
    <>
      <path d="M1.8 12S5.6 5.4 12 5.4 22.2 12 22.2 12 18.4 18.6 12 18.6 1.8 12 1.8 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  eyeOff: (
    <>
      <path d="M9.9 5.7A9.8 9.8 0 0 1 12 5.4c6.4 0 10.2 6.6 10.2 6.6a17 17 0 0 1-3.2 4M6.1 7.6A16.7 16.7 0 0 0 1.8 12S5.6 18.6 12 18.6a9.7 9.7 0 0 0 3.9-.8" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M2 2l20 20" />
    </>
  ),
  alert: (
    <>
      <path d="M10.3 3.9 1.9 18.4a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4.4M12 17.4h.01" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9.2" />
      <path d="M12 7v5.4l3.4 2" />
    </>
  ),
  send: <path d="M21.4 2.6 10.8 13.2M21.4 2.6l-6.8 18.8-3.8-8.2-8.2-3.8L21.4 2.6Z" />,
  shield: (
    <>
      <path d="M12 21.6s7.6-3.4 7.6-9.6V5.6L12 2.4 4.4 5.6V12c0 6.2 7.6 9.6 7.6 9.6Z" />
      <path d="m8.8 11.8 2.2 2.2 4.2-4.4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4.2" />
      <path d="M4.2 21.4a7.8 7.8 0 0 1 15.6 0" />
    </>
  ),
  file: (
    <>
      <path d="M14 2.8H6.4a2 2 0 0 0-2 2v14.4a2 2 0 0 0 2 2h11.2a2 2 0 0 0 2-2V8.4L14 2.8Z" />
      <path d="M14 2.8v5.6h5.6M8.4 13h7.2M8.4 17h5" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
}

export default function Icon({ name, size = 18, strokeWidth = 1.8, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {icons[name] || icons.sparkles}
    </svg>
  )
}
