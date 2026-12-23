import { useLocation } from 'react-router-dom'
import { LockKeyhole, Mail } from 'lucide-react'
import { auth } from '../auth.js'
import AuthForm, { Field } from '../components/AuthForm.jsx'

export default function SignIn({ onSignedIn }) {
  const { state } = useLocation()

  async function signIn({ useremail, userpassword, remember }) {
    const { data } = await auth.post('/login', {
      useremail, userpassword, remember: remember === 'on',
    })
    onSignedIn(data.checkEmail)
  }

  return (
    <AuthForm heading="Welcome back" submitLabel="Sign in" onSubmit={signIn}
      subtitle={state?.email ? 'Account created. Sign in to continue.' : 'Sign in to access your dashboard.'}
      prompt="Don’t have an account?" link="Create account" to="/register">
      <Field icon={Mail} label="Email address" type="email" name="useremail"
        placeholder="you@example.com" defaultValue={state?.email} autoComplete="email" />
      <Field icon={LockKeyhole} label="Password" type="password" name="userpassword"
        placeholder="Enter your password" autoComplete="current-password" />
      <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm font-semibold text-muted">
        <input type="checkbox" name="remember" className="size-4 accent-accent" />
        Keep me signed in
      </label>
    </AuthForm>
  )
}
