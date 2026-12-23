import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { auth } from './auth.js'
import AuthLayout from './components/AuthLayout.jsx'
import SignIn from './pages/SignIn.jsx'
import SignUp from './pages/SignUp.jsx'
import Dashboard from './pages/Dashboard.jsx'

export default function App() {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    auth.get('/session', { signal: controller.signal })
      .then(({ data }) => setUser(data.checkEmail))
      .catch(() => setUser(null))
      .finally(() => {
        if (!controller.signal.aborted) setChecking(false)
      })
    return () => controller.abort()
  }, [])

  if (checking) {
    return <main className="grid min-h-svh place-items-center" role="status">Checking your session…</main>
  }

  const home = user ? '/dashboard' : '/login'
  return (
    <Routes>
      <Route element={user ? <Navigate to="/dashboard" replace /> : <AuthLayout />}>
        <Route path="/login" element={<SignIn onSignedIn={setUser} />} />
        <Route path="/register" element={<SignUp />} />
      </Route>
      <Route path="/dashboard" element={
        user ? <Dashboard user={user} onSignOut={() => setUser(null)} /> : <Navigate to="/login" replace />
      } />
      <Route path="*" element={<Navigate to={home} replace />} />
    </Routes>
  )
}
