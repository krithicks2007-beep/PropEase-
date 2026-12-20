/* Shadow-cat illustration for the sidebar promo card.
   Soft indigo silhouette, pink moon, sparkle and a grounded drop shadow. */
export default function CatArt() {
  return (
    <svg
      className="upgrade-card__art"
      viewBox="0 0 160 112"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="pe-cat-fur"
          x1="80"
          y1="8"
          x2="80"
          y2="104"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#4b458f" />
          <stop offset="0.55" stopColor="#2f2b64" />
          <stop offset="1" stopColor="#1e1a45" />
        </linearGradient>
      </defs>

      {/* Night accents */}
      <circle cx="128" cy="22" r="13.5" fill="#F8C3D6" />
      <path
        d="M22 14l2 5.6 5.6 2-5.6 2-2 5.6-2-5.6-5.6-2 5.6-2z"
        fill="#F8C3D6"
        opacity="0.8"
      />
      <circle cx="143" cy="52" r="2" fill="rgba(255,255,255,0.35)" />

      {/* Ground shadow */}
      <ellipse cx="82" cy="102" rx="50" ry="5.5" fill="rgba(8,56,56,0.3)" />

      {/* Tail */}
      <path
        d="M100 93C119 97 133 89 134.5 75C135.5 64 128 57 122.5 61.5C118.5 65 120.5 71.5 126 71.5"
        stroke="url(#pe-cat-fur)"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Ears */}
      <path d="M55 39L49.5 11Q49 8 51.8 9.4L72 22Z" fill="url(#pe-cat-fur)" />
      <path d="M99 39L104.5 11Q105 8 102.2 9.4L82 22Z" fill="url(#pe-cat-fur)" />
      <path d="M56 34L52.6 16L65 24.5Z" fill="#F8C3D6" opacity="0.55" />
      <path d="M98 34L101.4 16L89 24.5Z" fill="#F8C3D6" opacity="0.55" />

      {/* Head + body silhouette */}
      <ellipse cx="77" cy="43" rx="23" ry="19.5" fill="url(#pe-cat-fur)" />
      <path
        d="M64 55C55 67 50 81 52 92.5C53.5 98.5 61 101 74 101L84 101C99 101 106 97 106 89C106 77 98 66 90 55Z"
        fill="url(#pe-cat-fur)"
      />

      {/* Front paws */}
      <path
        d="M74.5 87V99M84.5 87V99"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Face */}
      <ellipse cx="68.5" cy="43" rx="2.6" ry="3.4" fill="#C7F5EC" />
      <ellipse cx="85.5" cy="43" rx="2.6" ry="3.4" fill="#C7F5EC" />
      <circle cx="67.7" cy="41.8" r="0.85" fill="#ffffff" opacity="0.9" />
      <circle cx="84.7" cy="41.8" r="0.85" fill="#ffffff" opacity="0.9" />
      <path d="M75.6 50.4h2.8l-1.4 1.6z" fill="#F8C3D6" opacity="0.9" />

      {/* Soft sheen on the head */}
      <path
        d="M60 35C63 28.5 70 25 78 24.5"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
