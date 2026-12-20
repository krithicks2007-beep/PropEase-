import cx from '../../lib/cx.js'
import './Field.css'

export default function Field({ label, hint, htmlFor, children, className = '' }) {
  return (
    <div className={cx('field', className)}>
      {label ? (
        <label className="field__label" htmlFor={htmlFor}>
          {label}
        </label>
      ) : null}
      {children}
      {hint ? <span className="field__hint">{hint}</span> : null}
    </div>
  )
}
