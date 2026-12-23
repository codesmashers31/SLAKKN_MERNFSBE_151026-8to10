import { Outlet } from 'react-router-dom'
import Brand from './Brand.jsx'
import Scenery from './Scenery.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function AuthLayout() {
  return (
    <main className="grid min-h-svh grid-rows-[auto_auto_1fr] p-3 md:grid-cols-2 md:grid-rows-1 md:p-4 lg:p-5">
      <header className="flex items-center justify-between px-2 pb-3 md:absolute md:top-8 md:right-8 md:p-0 lg:top-10 lg:right-10">
        <div className="md:hidden"><Brand /></div>
        <ThemeToggle />
      </header>
      <Scenery />
      <section className="flex items-center justify-center px-3 py-8 md:px-10 md:py-9 lg:px-14">
        <div className="w-full max-w-[416px]">
          <div className="mb-10 hidden md:block"><Brand /></div>
          <Outlet />
        </div>
      </section>
    </main>
  )
}
