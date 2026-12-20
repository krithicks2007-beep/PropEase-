import cx from '../../lib/cx.js'
import Button from './Button.jsx'
import './PromoCard.css'

function PromoArt() {
  return (
    <svg
      className="promo__art"
      viewBox="0 0 260 172"
      fill="none"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <circle cx="226" cy="30" r="16" fill="#FBD9E3" />
      <path d="M150 172v-24h30v-24h30V100h30v72H150Z" fill="#F8C3D6" />
      <path d="M150 148h30v-24h30V100h30" stroke="#F3A8C3" strokeWidth="2" strokeLinejoin="round" />
      <path d="M150 124h30M180 100h30" stroke="#FBD9E3" strokeWidth="2" />

      <path d="M44 172c0-24 12-42 32-52-14 18-20 34-20 52H44Z" fill="#1FA79B" />
      <path d="M20 172c4-20 16-32 34-36-12 12-18 24-20 36H20Z" fill="#F3A8C3" />
      <path d="M0 172c2-14 10-24 22-28-8 10-12 18-13 28H0Z" fill="#43BCB1" />

      <path d="M118 172c-2-26-8-48-18-64" stroke="#178F85" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M98 106C80 94 60 92 44 100c18 2 34 8 46 18 2-5 5-9 8-12Z"
        fill="#1FA79B"
      />
      <path
        d="M98 104C82 84 64 76 46 80c18 10 32 20 44 34Z"
        fill="#43BCB1"
      />
      <path
        d="M100 102C108 78 124 64 146 62c-16 14-28 28-36 46Z"
        fill="#1FA79B"
      />
      <path
        d="M102 106c22-6 44-2 58 12-20-2-38 0-52-6Z"
        fill="#43BCB1"
      />
      <path d="M100 102c-2-20 4-38 18-50-2 20-6 36-12 52Z" fill="#178F85" />
      <circle cx="96" cy="108" r="3" fill="#0F716A" />
    </svg>
  )
}

export default function PromoCard({ title, text, cta = 'Create', onCta, className = '' }) {
  return (
    <aside className={cx('promo', className)}>
      <div className="promo__copy">
        <h3>{title}</h3>
        <p>{text}</p>
        <Button variant="yellow" size="sm" pill onClick={onCta} className="promo__cta">
          {cta}
        </Button>
      </div>
      <PromoArt />
    </aside>
  )
}
