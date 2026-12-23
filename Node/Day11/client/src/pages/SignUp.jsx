import { useNavigate } from 'react-router-dom'
import { LockKeyhole, Mail, UserRound } from 'lucide-react'
import { auth } from '../auth.js'
import AuthForm, { Field } from '../components/AuthForm.jsx'

export default function SignUp() {
  const navigate = useNavigate()

  async function signUp(values) {
    await auth.post('/register', values)
    navigate('/login', { replace: true, state: { email: values.useremail.trim() } })
  }

  return (
    <AuthForm heading="Create account" submitLabel="Create account" onSubmit={signUp}
      subtitle="Enter your details to get started."
      prompt="Already have an account?" link="Sign in" to="/login">
      <Field icon={UserRound} label="Full name" name="username"
        placeholder="Your full name" autoComplete="name" />
      <Field icon={Mail} label="Email address" type="email" name="useremail"
        placeholder="you@example.com" autoComplete="email" />
      <Field icon={LockKeyhole} label="Password" type="password" name="userpassword" minLength={8}
        placeholder="At least 8 characters" autoComplete="new-password" />
    </AuthForm>
  )
}
