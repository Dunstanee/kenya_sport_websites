import { credit, teamPhotos } from '../data/media.js'

export default function TeamSports() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-clay">Rugby · volleyball · basketball</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-ink md:text-5xl">Pack down, set point, fast break.</h1>
        <p className="mt-5 text-lg text-ink/70">
          Kenya’s indoor and field sports share pitches with schools, churches, and county budgets. The common thread is
          travel — good teams become good bus managers first.
        </p>
      </header>

      <div className="mt-14 grid gap-8 lg:grid-cols-3">
        <article className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm">
          <div className="aspect-[16/10] bg-mist">
            <img
              src={teamPhotos.rugby.src}
              alt={teamPhotos.rugby.alt}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="p-7">
            <h2 className="font-display text-xl font-bold text-ink">Rugby union</h2>
            <p className="mt-3 text-sm text-ink/75">
              Kenya Cup weekends still feel like family reunions with tackles. RFUEA’s slope matters in the second half
              when calves tighten — mention the hill in your match reports, not only the tries.
            </p>
            <p className="mt-4 text-sm text-ink/75">
              Schools rugby in Nairobi carries scouts with notebooks and parents with umbrellas. Weigh-in drama is
              procedural; treat it as seriously as the coaches do.
            </p>
          </div>
        </article>
        <article className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm">
          <div className="aspect-[16/10] bg-mist">
            <img
              src={teamPhotos.volleyball.src}
              alt={teamPhotos.volleyball.alt}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="p-7">
            <h2 className="font-display text-xl font-bold text-ink">Volleyball</h2>
            <p className="mt-3 text-sm text-ink/75">
              KVF league nights turn gymnasiums into echo chambers. Rotation rules confuse casual fans — one clean
              explainer box in a story saves fifty angry replies.
            </p>
            <p className="mt-4 text-sm text-ink/75">
              Beach programmes along the coast grow every holiday season; sand burns and wind shift scoring patterns
              faster than indoor wood floors.
            </p>
          </div>
        </article>
        <article className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm">
          <div className="aspect-[16/10] bg-mist">
            <img
              src={teamPhotos.basketball.src}
              alt={teamPhotos.basketball.alt}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="p-7">
            <h2 className="font-display text-xl font-bold text-ink">Basketball</h2>
            <p className="mt-3 text-sm text-ink/75">
              University and club basketball share import players under tight budgets — visa timelines become roster
              stories. Nairobi’s best games often start after traffic thins.
            </p>
            <p className="mt-4 text-sm text-ink/75">
              School ball games qualifiers sometimes outshine senior gates in pure noise. Respect the brass bands — they
              are not ornamental.
            </p>
          </div>
        </article>
      </div>

      <p className="mt-8 text-xs text-ink/45">{credit}</p>

      <section className="mt-14 border-t border-ink/10 pt-12">
        <h2 className="font-display text-2xl font-bold text-ink">County hosts</h2>
        <p className="mt-3 max-w-3xl text-ink/75">
          When a county wins a bid to host finals, test the changing rooms and floodlights before you praise the
          “legacy” angle. Athletes will tell you the truth in two sentences if you ask after warm-ups.
        </p>
      </section>
    </div>
  )
}
