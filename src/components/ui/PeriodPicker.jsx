import Icon from './Icon.jsx'
import './PeriodPicker.css'

export default function PeriodPicker({ label = 'Period:', value = '1 March - 14 March', onClick }) {
  return (
    <div className="period">
      {label ? <span className="period__label">{label}</span> : null}
      <button type="button" className="period__btn" onClick={onClick}>
        <span className="period__cal">
          <Icon name="calendar" size={14} />
        </span>
        <span>{value}</span>
        <Icon name="chevronDown" size={14} className="period__chev" />
      </button>
    </div>
  )
}
