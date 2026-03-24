import { Link } from 'react-router-dom'
import KenyaFlag from './KenyaFlag.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <KenyaFlag className="h-8 w-12 shrink-0 rounded-sm ring-1 ring-paper/20" />
            <p className="font-display text-lg font-bold">SportKe</p>
          </div>
          <p className="mt-3 max-w-xs text-sm text-paper/70">
            Coverage shaped around Kenyan venues, calendars, and the people who fill the terraces — not generic
            templates.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/50">Navigate</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link className="text-paper/80 hover:text-paper" to="/football">
                Football
              </Link>
            </li>
            <li>
              <Link className="text-paper/80 hover:text-paper" to="/rally">
                Safari Rally
              </Link>
            </li>
            <li>
              <Link className="text-paper/80 hover:text-paper" to="/school-events">
                School sports & music
              </Link>
            </li>
            <li>
              <Link className="text-paper/80 hover:text-paper" to="/news">
                News desk
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/50">Colophon</p>
          <p className="mt-4 text-sm text-paper/70">
            Typography: Fraunces / Source Sans 3. Colours nod to forest, clay soil, and newsprint — not a stock “startup”
            gradient pack.
          </p>
          <p className="mt-4 text-xs text-paper/45">
            © {new Date().getFullYear()} SportKe demo. Facts cited in-page; verify with federations before commercial
            use.
          </p>
        </div>
      </div>
    </footer>
  )
}
