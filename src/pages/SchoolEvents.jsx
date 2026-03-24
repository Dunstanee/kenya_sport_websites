import { schoolCalendar } from '../data/content.js'
import { credit, schoolPhotos } from '../data/media.js'

export default function SchoolEvents() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-forest-bright">KSSSA · festivals · regionals</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-ink md:text-5xl">School sport is Kenya’s widest stadium.</h1>
        <p className="mt-5 text-lg text-ink/70">
          Games and music festivals move counties the way derbies move cities — buses, uniforms, adjudicators, and
          parents who took annual leave three months ago.
        </p>
      </header>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {schoolCalendar.map((item) => {
          const shot = schoolPhotos[item.title]
          return (
            <article
              key={item.title}
              className="relative overflow-hidden rounded-xl border border-ink/10 bg-paper shadow-sm"
            >
              {shot ? (
                <div className="aspect-[16/10] bg-mist">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : null}
              <div className="relative p-7">
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-savanna/25" />
                <p className="text-xs font-bold uppercase tracking-wider text-clay">{item.term}</p>
                <p className="mt-1 text-xs text-ink/45">{item.window}</p>
                <h2 className="mt-4 font-display text-xl font-bold text-ink">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{item.detail}</p>
              </div>
            </article>
          )
        })}
      </div>

      <p className="mt-8 text-xs text-ink/45">{credit}</p>

      <section className="mt-16 rounded-2xl bg-ink px-6 py-10 text-paper md:px-10">
        <h2 className="font-display text-2xl font-bold">For teachers and coaches</h2>
        <ul className="mt-6 grid gap-4 text-sm text-paper/80 md:grid-cols-2">
          <li className="border-l-2 border-savanna/70 pl-4">
            Keep scanned copies of clearance letters — gate committees vary by host school temperament, not only by
            rules.
          </li>
          <li className="border-l-2 border-savanna/70 pl-4">
            Music adjudication sheets reward intonation and stage presence; dynamics matter more than raw volume.
          </li>
          <li className="border-l-2 border-savanna/70 pl-4">
            Hydration plans are not optional for coastal hockey qualifiers — morning sessions exist for a reason.
          </li>
          <li className="border-l-2 border-savanna/70 pl-4">
            Rugby medicals: bring duplicates. One wet folder should not cost a prop a matchday.
          </li>
        </ul>
      </section>
    </div>
  )
}
