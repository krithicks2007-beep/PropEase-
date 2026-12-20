import cx from '../../lib/cx.js'
import './Card.css'

export default function Card({
  title,
  subtitle,
  action,
  children,
  className = '',
  bodyClassName = '',
  flush = false,
}) {
  return (
    <section className={cx('card', className)}>
      {title || action ? (
        <header className="card__head">
          <div>
            <h3 className="card__title">{title}</h3>
            {subtitle ? <p className="card__sub">{subtitle}</p> : null}
          </div>
          {action ? <div className="card__action">{action}</div> : null}
        </header>
      ) : null}
      <div className={cx('card__body', flush && 'card__body--flush', bodyClassName)}>{children}</div>
    </section>
  )
}
