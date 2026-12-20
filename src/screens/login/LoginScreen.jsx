import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { ACCOUNTS } from '../../data/mock.js'
import Button from '../../components/ui/Button.jsx'
import Field from '../../components/ui/Field.jsx'
import Icon from '../../components/ui/Icon.jsx'
import './LoginScreen.css'

const DEMO = {
  tenant: { email: 'tenant@demo.com', password: 'tenant123' },
  owner: { email: 'owner@demo.com', password: 'owner123' },
}

export default function LoginScreen() {
  const { user, login } = useAuth()
  const navigate = useNavigate()

  const [role, setRole] = useState('tenant')
  const [email, setEmail] = useState(DEMO.tenant.email)
  const [password, setPassword] = useState(DEMO.tenant.password)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) {
    return <Navigate to={user.role === 'owner' ? '/owner' : '/tenant'} replace />
  }

  const pickRole = (nextRole) => {
    setRole(nextRole)
    setEmail(DEMO[nextRole].email)
    setPassword(DEMO[nextRole].password)
    setError('')
  }

  const fillDemo = (nextRole) => {
    setRole(nextRole)
    setEmail(DEMO[nextRole].email)
    setPassword(DEMO[nextRole].password)
    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    window.setTimeout(() => {
      try {
        const nextUser = login(email, password)
        navigate(nextUser.role === 'owner' ? '/owner' : '/tenant', { replace: true })
      } catch (err) {
        setError(err.message)
        setLoading(false)
      }
    }, 500)
  }

  return (
    <div className="login">
      <div className="login__frame">
        <div className="login__card">
          <aside className="login__aside">
            <div className="login__brand">
              <span className="login__brand-mark">
                <Icon name="pin" size={19} strokeWidth={1.9} />
              </span>
              <span>PropEase</span>
            </div>

            <div className="login__aside-body">
              <p className="login__aside-eyebrow">Property management, simplified</p>
              <h1>
                Your rental,
                <br />
                running itself.
              </h1>
              <p className="login__aside-text">
                Maintenance, rent and lease answers — handled in one calm place.
              </p>

              <ul className="login__features">
                <li>
                  <span className="login__check">
                    <Icon name="check" size={12} strokeWidth={2.4} />
                  </span>
                  AI-classified maintenance
                </li>
                <li>
                  <span className="login__check">
                    <Icon name="check" size={12} strokeWidth={2.4} />
                  </span>
                  Fair rent predictions
                </li>
                <li>
                  <span className="login__check">
                    <Icon name="check" size={12} strokeWidth={2.4} />
                  </span>
                  24/7 lease assistant
                </li>
              </ul>
            </div>

            <div className="login__aside-card">
              <span className="login__live">
                <span className="login__live-dot" />
                AI assistant online
              </span>
              <p>“Answers straight from your lease — no late-night calls.”</p>
            </div>
          </aside>

          <main className="login__main">
            <div className="login__eyebrow">Welcome back</div>
            <h2 className="login__title">Sign in to PropEase</h2>
            <p className="login__lede">Choose your portal and use the demo credentials.</p>

            <form className="login__form" onSubmit={handleSubmit} noValidate>
              <div className="role-switch" role="group" aria-label="Select your portal">
                <button
                  type="button"
                  className={`role-switch__btn${role === 'tenant' ? ' is-active' : ''}`}
                  onClick={() => pickRole('tenant')}
                  aria-pressed={role === 'tenant'}
                >
                  <Icon name="home" size={16} />
                  Tenant
                </button>
                <button
                  type="button"
                  className={`role-switch__btn${role === 'owner' ? ' is-active' : ''}`}
                  onClick={() => pickRole('owner')}
                  aria-pressed={role === 'owner'}
                >
                  <Icon name="key" size={16} />
                  Owner
                </button>
              </div>

              {error ? (
                <div className="login__error" role="alert">
                  <Icon name="alert" size={15} />
                  <span>{error}</span>
                </div>
              ) : null}

              <Field label="Email address" htmlFor="login-email">
                <div className="login__input-wrap">
                  <Icon name="mail" size={16} className="login__input-icon" />
                  <input
                    id="login-email"
                    type="email"
                    className="input login__input"
                    value={email}
                    autoComplete="username"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
              </Field>

              <Field label="Password" htmlFor="login-password">
                <div className="login__input-wrap">
                  <Icon name="lock" size={16} className="login__input-icon" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    className="input login__input login__input--password"
                    value={password}
                    autoComplete="current-password"
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Your password"
                  />
                  <button
                    type="button"
                    className="login__eye"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    <Icon name={showPassword ? 'eyeOff' : 'eye'} size={16} />
                  </button>
                </div>
              </Field>

              <div className="login__row">
                <label className="login__checkline">
                  <input type="checkbox" defaultChecked />
                  Keep me signed in
                </label>
                <button
                  type="button"
                  className="login__forgot"
                  onClick={() =>
                    setError('Demo build — use one of the demo accounts below to sign in.')
                  }
                >
                  Forgot password?
                </button>
              </div>

              <Button
                type="submit"
                size="md"
                block
                loading={loading}
                iconRight={loading ? null : <Icon name="arrowRight" size={17} />}
                className="login__submit"
              >
                {loading ? 'Signing in…' : 'Sign in'}
              </Button>

              <div className="login__divider">
                <span>Demo accounts</span>
              </div>

              <div className="login__demos">
                <button
                  type="button"
                  className={`demo-card${role === 'tenant' ? ' is-active' : ''}`}
                  onClick={() => fillDemo('tenant')}
                >
                  <span className="demo-card__role">Tenant</span>
                  <span className="demo-card__cred">{ACCOUNTS['tenant@demo.com'].email}</span>
                  <span className="demo-card__cred">{ACCOUNTS['tenant@demo.com'].password}</span>
                </button>
                <button
                  type="button"
                  className={`demo-card${role === 'owner' ? ' is-active' : ''}`}
                  onClick={() => fillDemo('owner')}
                >
                  <span className="demo-card__role">Owner</span>
                  <span className="demo-card__cred">{ACCOUNTS['owner@demo.com'].email}</span>
                  <span className="demo-card__cred">{ACCOUNTS['owner@demo.com'].password}</span>
                </button>
              </div>
            </form>

            <p className="login__foot">PropEase · Smart property management</p>
          </main>
        </div>
      </div>
    </div>
  )
}
