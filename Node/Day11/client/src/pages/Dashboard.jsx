import { useState } from 'react'
import { CalendarDays, Fingerprint, LogOut, Mail, UserRound } from 'lucide-react'
import { auth, errorMessage } from '../auth.js'
import Brand from '../components/Brand.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'
import mountains from '../assets/seceda.webp'

function Detail({ icon: Icon, label, children }) {
  return (
    <div className="flex min-w-0 items-center gap-3.5">
      <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-soft text-accent">
        <Icon size={21} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <dt className="text-sm font-medium text-muted">{label}</dt>
        <dd className="mt-0.5 font-bold wrap-anywhere">{children}</dd>
      </div>
    </div>
  )
}

export default function Dashboard({ user, onSignOut }) {
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const firstName = user.username?.trim().split(/\s+/)[0]
  const emailBreak = user.useremail.indexOf('@') + 1

  async function signOut() {
    setPending(true)
    try {
      await auth.post('/logout')
      onSignOut()
    } catch (error) {
      setError(errorMessage(error))
      setPending(false)
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-4 pb-10 sm:px-8">
      <title>Dashboard | Alpine</title>
      <header className="flex items-center justify-between gap-3 py-5 sm:py-8">
        <Brand />
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button type="button" onClick={signOut} disabled={pending}
            className="flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-bold transition hover:bg-soft disabled:opacity-60">
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </header>
      {error && <p role="alert" className="mb-4 text-warning">{error}</p>}
      <section className="relative isolate flex min-h-60 flex-col justify-end overflow-hidden rounded-3xl p-6 text-white sm:min-h-72 sm:p-11">
        <img src={mountains} alt="" className="absolute inset-0 -z-20 size-full object-cover object-[center_30%] sm:object-[center_16%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-tr from-[#031f22]/95 via-[#082e2a]/45 to-transparent" />
        <p className="mb-3 text-xs font-bold tracking-[0.2em] uppercase">Dashboard</p>
        <h1 className="text-4xl font-extrabold tracking-tight wrap-anywhere sm:text-5xl">
          {firstName ? `Welcome, ${firstName}!` : 'Welcome!'}
        </h1>
      </section>
      <section className="mt-6 rounded-3xl border border-line bg-field p-5 sm:p-9">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
          <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">Account details</h2>
          <span className="flex items-center gap-2 rounded-full bg-soft px-3 py-1.5 text-xs font-bold text-accent">
            <span className="size-2 rounded-full bg-accent" /> Signed in
          </span>
        </header>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-9">
          <Detail icon={UserRound} label="Full name">{user.username || 'Not provided'}</Detail>
          <Detail icon={Mail} label="Email address">
            {user.useremail.slice(0, emailBreak)}<wbr />{user.useremail.slice(emailBreak)}
          </Detail>
          <Detail icon={CalendarDays} label="Member since">
            {new Date(user.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}
          </Detail>
          <Detail icon={Fingerprint} label="User ID">{user._id}</Detail>
        </dl>
      </section>
    </main>
  )
}
