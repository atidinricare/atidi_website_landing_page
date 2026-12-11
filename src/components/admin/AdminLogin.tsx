'use client'
import { useEffect, useState, type FormEvent } from 'react'
import Link from 'next/link'
async function sessionStatus(signal?: AbortSignal) {
  const response = await fetch('/api/users/2fa/status', {
    credentials: 'same-origin',
    cache: 'no-store',
    signal,
  })
  return response.ok ? await response.json() : null
}

export function AdminLogin({ continueTo, disableTotp = false }: { continueTo?: string; disableTotp?: boolean }) {
  const [email, setEmail] = useState(''),
    [password, setPassword] = useState(''),
    [code, setCode] = useState(''),
    [recovery, setRecovery] = useState(false),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!continueTo || disableTotp) return
    // A cross-site navigation omits the Strict cookie. This same-origin request
    // can see an existing verified session after the login page has loaded.
    const controller = new AbortController()
    void sessionStatus(controller.signal)
      .then((status) => {
        if (status && !controller.signal.aborted)
          window.location.replace(status.recoveryCodesPending ? '/secure-admin-setup' : continueTo)
      })
      .catch(() => {})
    return () => controller.abort()
  }, [continueTo])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const response = await fetch('/api/users/login', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
          ...(disableTotp
            ? {}
            : recovery
              ? { 'x-atidi-recovery': code.trim() }
              : { 'x-atidi-totp': code.trim() }),
        },
        body: JSON.stringify({ email, password }),
      })
      if (!response.ok)
        throw new Error(
          response.status === 429
            ? 'Too many attempts. Please try again later.'
            : disableTotp
              ? 'Sign-in failed. Check your email and password.'
              : 'Sign-in failed. Check your email, password and authenticator or recovery code. If this is your first login, set up your authenticator below.',
        )
      if (disableTotp) {
        setPassword('')
        window.location.assign(continueTo ?? '/admin')
        return
      }
      const status = await sessionStatus()
      setPassword('')
      setCode('')
      // Reload server components using the native Payload session cookie.
      window.location.assign(
        status?.recoveryCodesPending ? '/secure-admin-setup' : (continueTo ?? '/admin'),
      )
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Sign-in failed.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <main className="atidi-login">
      <div className="atidi-login__card">
        <p className="atidi-login__brand">ATIDI CMS</p>
        <h1>Sign in</h1>
        <p>
          {disableTotp
            ? 'Enter your administrator email and password.'
            : 'Enter your administrator credentials and the current code from your authenticator.'}
        </p>
        <form onSubmit={submit}>
          <label>
            Email
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {!disableTotp && (
            <>
              <label>
                {recovery ? 'Recovery code' : '6-digit authenticator code'}
                <input
                  required
                  autoComplete="one-time-code"
                  inputMode={recovery ? 'text' : 'numeric'}
                  pattern={recovery ? '[a-fA-F0-9]{32}' : '[0-9]{6}'}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </label>
              <label className="atidi-login__check">
                <input
                  type="checkbox"
                  checked={recovery}
                  onChange={(e) => {
                    setRecovery(e.target.checked)
                    setCode('')
                    setError('')
                  }}
                />
                Use a one-time recovery code
              </label>
            </>
          )}
          {error && (
            <p role="alert" className="atidi-login__error">
              {error}
            </p>
          )}
          <button type="submit" disabled={busy}>
            {busy ? 'Verifying…' : 'Sign in'}
          </button>
        </form>
        {!disableTotp && (
          <p className="atidi-login__help">
            First login? <Link href="/secure-admin-setup">Set up your authenticator</Link>.
          </p>
        )}
        <p className="atidi-login__help">
          <Link href="/admin/forgot">Forgot password?</Link>{' '}
          {disableTotp
            ? 'Need an account? Contact your administrator.'
            : 'Need an account or lost your authenticator and recovery codes? Contact your administrator.'}
        </p>
      </div>
    </main>
  )
}
