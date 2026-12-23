import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'

  function toggle() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
    setDark(!dark)
  }

  return (
    <button type="button" onClick={toggle} title={label} aria-label={label}
      className="grid size-10 place-items-center rounded-full border border-line bg-paper text-ink transition hover:bg-soft">
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  )
}
