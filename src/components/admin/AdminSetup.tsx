'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'

type Step = 'credentials' | 'enroll' | 'verify' | 'codes' | 'complete'
export function AdminSetup({
  firstUser = false,
  resumeRecovery = false,
  alreadyEnrolled = false,
}: {
  firstUser?: boolean
  resumeRecovery?: boolean
  alreadyEnrolled?: boolean
}) {
  const [step, setStep] = useState<Step>(
    resumeRecovery ? 'codes' : alreadyEnrolled ? 'complete' : 'credentials',
  )
  const [bootstrap, setBootstrap] = useState(firstUser)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [name, setName] = useState('')
  const [secret, setSecret] = useState('')
  const [pendingCodes, setPendingCodes] = useState(false)
  const [code, setCode] = useState('')
  const [recovery, setRecovery] = useState(false)
  const [codes, setCodes] = useState<string[]>([])
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function dashboard() {
    // Reload the server components with the native Payload session cookie.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign('/admin/login')
  }
  async function post(path: string, data: object, extraHeaders: Record<string, string> = {}) {
    const response = await fetch(path, {
      method: 'POST',
      credentials: 'same-origin',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', ...extraHeaders },
      body: JSON.stringify(data),
    })
    const body = await response.json()
    if (!response.ok)
      throw new Error(
        response.status === 429
          ? 'Too many attempts. Please try again later.'
          : body.error || 'Sign-in failed. Check your details and code, then try again.',
      )
    return body
  }
  async function loadCodes() {
    setBusy(true)
    setError('')
    try {
      const body = await post('/api/users/2fa/recovery-codes', {})
      setCodes(body.recoveryCodes)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to load recovery codes.')
    } finally {
      setBusy(false)
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      if (step === 'credentials') {
        if (bootstrap) {
          if (password !== confirmation) throw new Error('The passwords do not match.')
          await post('/api/users/2fa/bootstrap', { email, password, name })
          setBootstrap(false)
        }
        const result = await post('/api/users/2fa/prepare', { email, password })
        setSecret(result.secret || '')
        setPendingCodes(!!result.recoveryCodesPending)
        setCode('')
        setStep(result.step === 'verify' ? 'complete' : result.step)
      } else {
        await post(
          '/api/users/login',
          { email, password },
          recovery
            ? { 'x-atidi-recovery': code.trim() }
            : { 'x-atidi-totp': code.trim() },
        )
        setPassword('')
        setSecret('')
        setCode('')
        if (step === 'enroll' || pendingCodes) {
          setStep('codes')
          await loadCodes()
        } else dashboard()
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Sign-in failed.')
    } finally {
      setBusy(false)
    }
  }
  function restart() {
    setStep('credentials')
    setPassword('')
    setConfirmation('')
    setSecret('')
    setCode('')
    setRecovery(false)
    setError('')
  }
  function downloadCodes() {
    const url = URL.createObjectURL(
      new Blob(
        [
          `ATIDI CMS recovery codes\nEach code works once. Keep these private.\n\n${codes.join('\n')}\n`,
        ],
        { type: 'text/plain' },
      ),
    )
    const a = document.createElement('a')
    a.href = url
    a.download = 'atidi-recovery-codes.txt'
    a.click()
    URL.revokeObjectURL(url)
  }
  return (
    <main className="atidi-login">
      <div className="atidi-login__card">
        <p className="atidi-login__brand">ATIDI CMS</p>
        <h1>
          {step === 'complete'
            ? 'Two-factor authentication is already enabled'
            : step === 'codes'
              ? 'Save your recovery codes'
              : bootstrap
                ? 'Create your first administrator'
                : step === 'enroll'
                  ? 'Set up your authenticator'
                  : step === 'verify'
                    ? 'Verify your identity'
                    : 'Set up two-factor authentication'}
        </h1>
        <p>
          {step === 'complete'
            ? 'Use your authenticator on the admin login page for future sign-ins.'
            : step === 'credentials'
              ? bootstrap
                ? 'Choose your own account details. Next, you will set up two-factor authentication.'
                : 'Confirm your administrator email and password to register your authenticator. This step does not sign you in.'
              : step === 'enroll'
                ? 'Add a time-based account in Google Authenticator or Microsoft Authenticator using this setup key. Then enter the code from your app.'
                : step === 'verify'
                  ? `Enter ${recovery ? 'an unused recovery code' : 'the current code from your authenticator'} for ${email}.`
                  : 'Each code works once if you lose access to your authenticator. Store these privately; they are shown only once.'}
        </p>
        {step === 'complete' ? (
          <p>
            Your account is already enrolled. Use{' '}
            <Link href="/admin/login">the admin login page</Link> with your password and
            authenticator code.
          </p>
        ) : step !== 'codes' ? (
          <form onSubmit={submit}>
            {step === 'credentials' ? (
              <>
                {bootstrap && (
                  <label>
                    Name
                    <input
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                )}
                <label>
                  Email
                  <input
                    type="email"
                    autoComplete="username"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <label>
                  Password
                  <input
                    type="password"
                    autoComplete={bootstrap ? 'new-password' : 'current-password'}
                    minLength={bootstrap ? 12 : undefined}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </label>
                {bootstrap && (
                  <label>
                    Confirm password
                    <input
                      type="password"
                      autoComplete="new-password"
                      required
                      value={confirmation}
                      onChange={(e) => setConfirmation(e.target.value)}
                    />
                  </label>
                )}
              </>
            ) : (
              <>
                {step === 'enroll' && (
                  <label>
                    Authenticator setup key
                    <input
                      aria-label="Authenticator secret"
                      className="atidi-login__secret"
                      readOnly
                      value={secret}
                    />
                  </label>
                )}
                <label>
                  {recovery ? 'Recovery code' : '6-digit authenticator code'}
                  <input
                    autoFocus
                    required
                    autoComplete="one-time-code"
                    inputMode={recovery ? 'text' : 'numeric'}
                    pattern={recovery ? '[a-fA-F0-9]{32}' : '[0-9]{6}'}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </label>
                {step === 'verify' && (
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
                )}
              </>
            )}
            {error && (
              <p role="alert" className="atidi-login__error">
                {error}
              </p>
            )}
            <button disabled={busy} type="submit">
              {busy
                ? 'Please wait…'
                : step === 'credentials'
                  ? bootstrap
                    ? 'Create account and continue'
                    : 'Continue'
                  : step === 'enroll'
                    ? 'Verify and enable 2FA'
                    : 'Set up two-factor authentication'}
            </button>
            {step !== 'credentials' && (
              <button
                disabled={busy}
                className="atidi-login__secondary"
                type="button"
                onClick={restart}
              >
                Use a different account
              </button>
            )}
          </form>
        ) : (
          <section>
            {codes.length ? (
              <>
                <textarea aria-label="Recovery codes" readOnly rows={10} value={codes.join('\n')} />
                <button className="atidi-login__secondary" onClick={downloadCodes}>
                  Download recovery codes
                </button>
                <label className="atidi-login__check">
                  <input
                    type="checkbox"
                    checked={saved}
                    onChange={(e) => setSaved(e.target.checked)}
                  />
                  I have saved my recovery codes
                </label>
                <button disabled={!saved} onClick={dashboard}>
                  Continue to admin
                </button>
              </>
            ) : (
              <button disabled={busy} onClick={loadCodes}>
                {busy ? 'Loading…' : 'Show my recovery codes'}
              </button>
            )}
            {error && (
              <p role="alert" className="atidi-login__error">
                {error}
              </p>
            )}
          </section>
        )}
        {(step === 'verify' || step === 'enroll') && (
          <p className="atidi-login__help">
            Keep your device time automatic. Lost your authenticator and recovery codes? Contact
            your administrator.
          </p>
        )}
      </div>
    </main>
  )
}
