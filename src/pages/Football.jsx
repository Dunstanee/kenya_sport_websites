import FigureImage from '../components/FigureImage.jsx'
import { footballFacts } from '../data/content.js'
import { credit, pageBanners } from '../data/media.js'

export default function Football() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <FigureImage
        src={pageBanners.football.src}
        alt={pageBanners.football.alt}
        aspect="aspect-[21/9]"
        className="mb-10"
        caption={credit}
        priority
      />
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-clay">FKF Premier League · Harambee Stars</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-ink md:text-5xl">Football in Kenya is a Tuesday problem too.</h1>
        <p className="mt-5 text-lg text-ink/70">
          Midweek fixtures, federation calendars, and the slow grind of squad rotation — this page is for supporters
          who read line-ups before they read headlines.
        </p>
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_320px]">
        <article className="space-y-8 text-ink/80">
          <section>
            <h2 className="font-display text-2xl font-bold text-ink">Domestic league</h2>
            <p className="mt-3">
              The FKF Premier League’s density rewards depth. Kenya Police’s 2025 title run was not a fluke of one
              weekend — it tracked years of recruitment after promotion, the kind of project that shows up in consistent
              away points as much as home noise.
            </p>
            <p className="mt-4">
              Gor Mahia and AFC Leopards still bend light toward Nyayo when the Mashemeji derby lands; a single goal
              there reopens narratives for the whole city press corps. If you travel in from upcountry, plan parking
              before you plan pre-match — security cordons shift with the opponent.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-ink">National team cycles</h2>
            <p className="mt-3">
              Harambee Stars’ home CHAN campaign reminded Nairobi how loud Kasarani can be when the group stage goes
              right. The Morocco result will linger in terrace songs longer than the penalty exit — that is how football
              memory works here.
            </p>
            <p className="mt-4">
              Club coaches still grumble about release dates every window. Document those tensions honestly: they shape
              who is match-fit when league play resumes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-ink">Reporting notes</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5">
              <li>Carry two power banks — mixed zones drain batteries faster than you expect.</li>
              <li>Confirm kick-off delays on official club channels; gate times lie sometimes.</li>
              <li>For schools football, distinguish county finals from national phases — travel budgets differ massively.</li>
            </ul>
          </section>
        </article>

        <aside className="space-y-6">
          <div className="rounded-xl border border-ink/10 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">Notebook</p>
            <ul className="mt-4 space-y-4 text-sm text-ink/75">
              {footballFacts.map((line) => (
                <li key={line} className="border-l-2 border-forest/40 pl-4">
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-forest p-6 text-paper">
            <p className="text-xs font-semibold uppercase tracking-wider text-paper/50">Fixture hygiene</p>
            <p className="mt-3 text-sm text-paper/85">
              When in doubt, cross-check FKF communications and club X accounts on the morning of the match. Rain in
              Nairobi does not always mean a postponement — it depends on drainage work that week.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
