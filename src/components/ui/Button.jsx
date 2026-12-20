import cx from '../../lib/cx.js'
import './Button.css'

export default function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  pill = false,
  block = false,
  icon = null,
  iconRight = null,
  loading = false,
  className = '',
  children,
  ...rest
}) {
  return (
    <Component
      className={cx(
        'btn',
        `btn--${variant}`,
        `btn--${size}`,
        pill && 'btn--pill',
        block && 'btn--block',
        className,
      )}
      {...rest}
    >
      {loading ? <span className="spinner" aria-hidden="true" /> : icon}
      {children ? <span>{children}</span> : null}
      {iconRight}
    </Component>
  )
}
