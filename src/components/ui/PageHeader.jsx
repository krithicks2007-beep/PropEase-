import cx from '../../lib/cx.js'
import './PageHeader.css'

export default function PageHeader({ title, subtitle, action, className = '' }) {
  return (
    <header className={cx('page-header', className)}>
      <div className="page-header__copy">
        <h1 className="page-title">{title}</h1>
        {subtitle ? <p className="page-sub">{subtitle}</p> : null}
      </div>
      {action ? <div className="page-header__action">{action}</div> : null}
    </header>
  )
}
