'use client'
import { useState, type FormEvent } from 'react'
import Link from 'next/link'
export function AdminPasswordReset({ token }: { token: string }) {
  const [password, setPassword] = useState(''),
    [confirmation, setConfirmation] = useState(''),
    [code, setCode] = useState(''),
    [recovery, setRecovery] = useState(false),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    if (password !== confirmation) {
      setError('The passwords do not match.')
      return
    }
    setBusy(true)
    try {
      const response = await fetch('/api/users/reset-password', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
          ...(recovery
            ? { 'x-atidi-recovery': code.trim() }
            : { 'x-atidi-totp': code.trim() }),
        },
        body: JSON.stringify({ token, password }),
      })
      if (!response.ok)
        throw new Error(
          'Password reset failed. Check the reset link and second factor, or try again later.',
        )
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign('/admin/login')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Password reset failed.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <main className="atidi-login">
      <div className="atidi-login__card">
        <p className="atidi-login__brand">ATIDI CMS</p>
        <h1>Reset your password</h1>
        <p>Your authenticator or an unused recovery code is required to reset your password.</p>
        {!token ? (
          <p role="alert">This reset link is missing its token. Request a new reset link.</p>
        ) : (
          <form onSubmit={submit}>
            <label>
              New password
              <input
                type="password"
                required
                minLength={12}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <label>
              Confirm new password
              <input
                type="password"
                required
                autoComplete="new-password"
                value={confirmation}
                onChange={(e) => setConfirmation(e.target.value)}
              />
            </label>
            <label>
              {recovery ? 'Recovery code' : '6-digit authenticator code'}
              <input
                required
                autoComplete="one-time-code"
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
                }}
              />
              Use a one-time recovery code
            </label>
            {error && (
              <p role="alert" className="atidi-login__error">
                {error}
              </p>
            )}
            <button disabled={busy} type="submit">
              {busy ? 'Please wait…' : 'Reset password'}
            </button>
          </form>
        )}
        <p className="atidi-login__help">
          <Link href="/admin/login">Back to sign in</Link>
        </p>
      </div>
    </main>
  )
}
