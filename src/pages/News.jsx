import { newsBriefs } from '../data/content.js'
import { credit, newsPhotos } from '../data/media.js'

export default function News() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <header className="border-b border-ink/10 pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-clay">Wire file</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-ink md:text-5xl">News desk</h1>
        <p className="mt-4 max-w-2xl text-ink/70">
          Short briefs with dates and provenance hints. Verify against federation releases before you print — this demo
          site is a layout reference, not a wire service.
        </p>
      </header>

      <ul className="mt-12 space-y-12">
        {newsBriefs.map((n) => {
          const thumb = newsPhotos[n.id]
          return (
            <li
              key={n.id}
              className="grid gap-8 border-b border-ink/10 pb-12 last:border-0 md:grid-cols-[minmax(0,200px)_1fr] lg:grid-cols-[minmax(0,280px)_1fr]"
            >
              <div className="space-y-3">
                {thumb ? (
                  <div className="overflow-hidden rounded-xl border border-ink/10 bg-mist shadow-sm">
                    <div className="aspect-[4/3]">
                      <img
                        src={thumb.src}
                        alt={thumb.alt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                ) : null}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-forest">{n.category}</p>
                  <p className="mt-2 text-sm text-ink/45">{n.date}</p>
                </div>
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-ink">{n.title}</h2>
                <p className="mt-3 text-ink/75">{n.dek}</p>
                <p className="mt-4 text-xs text-ink/45">Source trail: {n.sourceNote}</p>
              </div>
            </li>
          )
        })}
      </ul>

      <p className="mt-4 text-xs text-ink/45">{credit}</p>
    </div>
  )
}
