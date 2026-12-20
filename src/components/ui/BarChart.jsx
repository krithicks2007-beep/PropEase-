import { useState } from 'react'
import cx from '../../lib/cx.js'
import './BarChart.css'

const money = (value, decimals = 0) =>
  `₹${Number(value).toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`

export default function BarChart({
  labels,
  values,
  max,
  todayIndex = 0,
  unit = 'day',
  className = '',
}) {
  const [active, setActive] = useState(todayIndex)
  const top = max || Math.max(...values) * 1.12
  const ticks = [top, (top * 2) / 3, top / 3, 0]
  const activeValue = values[active] ?? 0
  const activePct = Math.max(2, Math.min(100, (activeValue / top) * 100))
  const xPct = ((active + 0.5) / values.length) * 100
  const shift = xPct < 14 ? '0%' : xPct > 86 ? '-100%' : '-50%'

  return (
    <div className={cx('chart', className)}>
      <div className="chart__body">
        <div className="chart__y" aria-hidden="true">
          {ticks.map((tick) => (
            <span key={tick} style={{ top: `${(1 - tick / top) * 100}%` }}>
              {money(tick)}
            </span>
          ))}
        </div>

        <div className="chart__main">
          <div className="chart__plot">
            <div className="chart__grid" aria-hidden="true">
              {ticks.map((tick) => (
                <span key={tick} style={{ top: `${(1 - tick / top) * 100}%` }} />
              ))}
            </div>

            <div className="chart__bars" onMouseLeave={() => setActive(todayIndex)}>
              {values.map((value, index) => (
                <div
                  key={labels[index] ?? index}
                  className="chart__slot"
                  onMouseEnter={() => setActive(index)}
                  title={`${labels[index]} — ${money(value, 2)}`}
                >
                  <span
                    className={cx('chart__bar', index === todayIndex && 'is-today')}
                    style={{
                      height: `${Math.max(3, (value / top) * 100)}%`,
                      animationDelay: `${index * 32}ms`,
                    }}
                  />
                </div>
              ))}
            </div>

            <div
              className="chart__tip"
              style={{ left: `${xPct}%`, bottom: `calc(${activePct}% + 14px)`, transform: `translateX(${shift})` }}
            >
              <strong>{money(activeValue, 2)}</strong>
              <span>Total per {unit}</span>
            </div>
          </div>

          <div className="chart__x" aria-hidden="true">
            {labels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
