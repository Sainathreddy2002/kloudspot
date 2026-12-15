import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import logo from '../assets/kloudspot-logo.svg'
import { Loader } from '../components/Loader'
import { EyeIcon, EyeOffIcon } from '../components/icons'
import { useAuthStore } from '../stores/authStore'

export function LoginPage() {
  const token = useAuthStore((s) => s.token)
  const setSession = useAuthStore((s) => s.setSession)
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (token) return <Navigate to="/" replace />

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      const jwt = await login({ email: email.trim(), password })
      setSession(jwt, email.trim())
      navigate('/', { replace: true })
    } catch (err) {
      const message =
        (err as { response?: { data?: { message?: string; errorMessage?: string } } })?.response
          ?.data?.message ||
        (err as { response?: { data?: { errorMessage?: string } } })?.response?.data
          ?.errorMessage ||
        'Invalid login credentials'
      setError(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-page__scrim" />
      <div className="login-page__content">
        <h1 className="login-page__headline">
          Welcome to the
          <br />
          Crowd Management System
        </h1>

        <form className="login-card" onSubmit={onSubmit} noValidate>
          <div className="login-card__header">
            <img src={logo} alt="kloudspot" />
          </div>

          <div className="login-card__body">
            <label className="field">
              <span>
                Log In <em>*</em>
              </span>
              <input
                type="text"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="field">
              <span>
                Password <em>*</em>
              </span>
              <div className="field__password">
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="field__toggle"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </label>

            {error && <p className="login-card__error">{error}</p>}

            <button type="submit" className="login-card__submit" disabled={submitting}>
              {submitting ? <Loader size="sm" /> : 'Login'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
