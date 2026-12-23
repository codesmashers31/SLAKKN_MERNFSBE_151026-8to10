import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CircleAlert, Eye, EyeOff, LoaderCircle } from 'lucide-react'
import { errorMessage } from '../auth.js'

export function Field({ label, type = 'text', icon: Icon, ...input }) {
  const [visible, setVisible] = useState(false)
  const password = type === 'password'

  return (
    <div>
      <label htmlFor={input.name} className="mb-2 block text-sm font-bold">{label}</label>
      <div className="flex h-[52px] items-center gap-3 rounded-xl border border-line bg-field pl-4 text-muted shadow-xs transition focus-within:border-accent focus-within:ring-3 focus-within:ring-accent/10">
        <Icon size={19} aria-hidden="true" className="shrink-0" />
        <input id={input.name} type={visible ? 'text' : type} required {...input}
          className="h-full min-w-0 flex-1 pr-2 text-base font-medium text-ink outline-none placeholder:text-muted/75 md:text-[15px]" />
        {password && (
          <button type="button" aria-label={visible ? 'Hide password' : 'Show password'}
            className="grid h-full w-12 place-items-center rounded-xl hover:text-accent"
            onClick={() => setVisible(!visible)}>
            {visible ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>
    </div>
  )
}

export default function AuthForm({ heading, subtitle, submitLabel, onSubmit, children, prompt, link, to }) {
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (pending) return
    setError('')
    setPending(true)
    try {
      await onSubmit(Object.fromEntries(new FormData(event.currentTarget)))
    } catch (error) {
      setError(errorMessage(error))
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <title>{`${submitLabel} | Alpine`}</title>
      <h1 className="text-4xl leading-[1.15] font-extrabold tracking-[-0.052em] lg:text-[44px]">{heading}</h1>
      <p className="mt-2.5 text-[15px] font-medium text-muted sm:text-base">{subtitle}</p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-5 md:mt-9">
        {children}
        {error && (
          <p role="alert" className="flex items-start gap-2 text-sm font-semibold text-warning">
            <CircleAlert size={18} className="mt-0.5 shrink-0" /> {error}
          </p>
        )}
        <button type="submit" disabled={pending}
          className="group mt-1 flex h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-accent font-bold text-paper shadow-sm transition hover:brightness-90 disabled:cursor-wait disabled:opacity-70">
          {submitLabel}
          {pending ? <LoaderCircle className="animate-spin" size={19} /> :
            <ArrowRight className="motion-safe:transition-transform group-hover:translate-x-1" size={19} />}
        </button>
      </form>
      <p className="mt-7 text-center text-[15px] font-medium text-muted">
        {prompt}{' '}
        <Link to={to} className="font-extrabold text-accent underline-offset-4 hover:underline">{link}</Link>
      </p>
    </>
  )
}
