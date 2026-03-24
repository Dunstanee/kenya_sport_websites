import FigureImage from '../components/FigureImage.jsx'
import { credit, pageBanners } from '../data/media.js'

export default function Athletics() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <FigureImage
        src={pageBanners.athletics.src}
        alt={pageBanners.athletics.alt}
        aspect="aspect-[21/9]"
        className="mb-10"
        caption={credit}
        priority
      />
      <div className="flex flex-col gap-6 border-b border-ink/10 pb-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-forest-bright">Road · track · cross</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-ink md:text-5xl">Kenya’s clock starts before sunrise.</h1>
          <p className="mt-4 text-lg text-ink/70">
            From Iten’s morning mist to city 10Ks that close Thika Road lanes, athletics here is infrastructure,
            coaching trees, and logistics — not only medals.
          </p>
        </div>
        <div className="rounded-lg border border-ink/10 bg-white px-5 py-4 text-sm text-ink/65">
          <p className="font-semibold text-ink">Meet directors</p>
          <p className="mt-2">
            If your story ignores seeding lists and medical tents, you are writing tourism — not sport.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-3">
        <section className="md:col-span-2 space-y-5 text-ink/80">
          <h2 className="font-display text-2xl font-bold text-ink">Road racing economy</h2>
          <p>
            Major city races contract police traffic units weeks ahead. Sponsors want clean broadcast lines; residents
            want predictable closures. The friction between those two truths is where local reporting earns trust.
          </p>
          <p>
            Eldoret and Iten remain narrative magnets for international press — remember the coaches and physios who
            never make the photo essay. Their visas, salaries, and school fees are part of performance too.
          </p>
          <h2 className="pt-6 font-display text-2xl font-bold text-ink">Schools pipeline</h2>
          <p>
            Provincial track meets still surface talent before agents arrive. File results with spelling-checked names
            and correct counties — families clip those PDFs for years.
          </p>
        </section>
        <aside className="space-y-4">
          <div className="rounded-xl bg-forest p-6 text-paper">
            <p className="text-xs font-semibold uppercase tracking-wider text-paper/50">Altitude truth</p>
            <p className="mt-3 text-sm leading-relaxed text-paper/85">
              Not every “Kenyan” training block happens at 2,400 m — be specific about camp locations when discussing
              physiology.
            </p>
          </div>
          <div className="rounded-xl border border-ink/10 bg-mist/40 p-6 text-sm text-ink/70">
            <p className="font-semibold text-ink">Anti-doping note</p>
            <p className="mt-2">
              Where Athletics Kenya and AIU statements conflict, quote both and timestamp. Ambiguity is preferable to
              a wrong certainty.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
