import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import KenyaFlag from './KenyaFlag.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/football', label: 'Football' },
  { to: '/rally', label: 'Safari & rally' },
  { to: '/athletics', label: 'Athletics' },
  { to: '/team-sports', label: 'Rugby & courts' },
  { to: '/school-events', label: 'School events' },
  { to: '/news', label: 'News desk' },
]

function linkClass({ isActive }) {
  return [
    'rounded-md px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-forest text-paper'
      : 'text-ink/75 hover:bg-mist hover:text-ink',
  ].join(' ')
}

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:py-4">
        <NavLink
          to="/"
          className="group flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <KenyaFlag className="h-9 w-[54px] shrink-0 rounded-sm shadow-sm ring-1 ring-ink/10 md:h-10 md:w-[60px]" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-tight text-forest md:text-2xl">
              SportKe
            </span>
            <span className="mt-1 hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45 sm:block">
              Nairobi
            </span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm font-semibold text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-ink/10 bg-paper lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3" aria-label="Mobile">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={linkClass}
                end={to === '/'}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
