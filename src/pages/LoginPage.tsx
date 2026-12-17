import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import logo from '../assets/kloudspot-logo.svg'
import { Loader } from '../components/Loader'
import { EyeIcon, EyeOffIcon } from '../components/icons'
import { useLoginMutation } from '../hooks/useLoginMutation'
import { useT } from '../i18n/useT'
import { useAuthStore } from '../stores/authStore'
import { useLocaleStore } from '../stores/localeStore'

export function LoginPage() {
  const t = useT()
  const locale = useLocaleStore((s) => s.locale)
  const setLocale = useLocaleStore((s) => s.setLocale)
  const token = useAuthStore((s) => s.token)
  const setSession = useAuthStore((s) => s.setSession)
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const loginMut = useLoginMutation({
    onSuccess: (jwt, email) => {
      setSession(jwt, email)
      navigate('/', { replace: true })
    },
  })

  if (token) return <Navigate to="/" replace />

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    loginMut.mutate({ email: email.trim(), password })
  }

  const error = loginMut.errorMessage(t('login.invalid'))

  return (
    <div className="login-page">
      <div className="login-page__scrim" />
      <div className="login-page__lang">
        <div className="topbar__lang" role="group" aria-label={t('lang.label')}>
          <button
            type="button"
            className={locale === 'en' ? 'is-active' : undefined}
            onClick={() => setLocale('en')}
          >
            En
          </button>
          <button
            type="button"
            className={locale === 'ar' ? 'is-active' : undefined}
            onClick={() => setLocale('ar')}
          >
            ع
          </button>
        </div>
      </div>
      <div className="login-page__content">
        <h1 className="login-page__headline">
          {t('login.headline1')}
          <br />
          {t('login.headline2')}
        </h1>

        <form className="login-card" onSubmit={onSubmit} noValidate>
          <div className="login-card__header">
            <img src={logo} alt="kloudspot" />
          </div>

          <div className="login-card__body">
            <label className="field">
              <span>
                {t('login.login')} <em>*</em>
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
                {t('login.password')} <em>*</em>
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
                  aria-label={showPassword ? t('login.hidePassword') : t('login.showPassword')}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </label>

            {error && <p className="login-card__error">{error}</p>}

            <button type="submit" className="login-card__submit" disabled={loginMut.isPending}>
              {loginMut.isPending ? <Loader size="sm" /> : t('login.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
