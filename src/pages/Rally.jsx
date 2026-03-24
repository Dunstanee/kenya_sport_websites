import FigureImage from '../components/FigureImage.jsx'
import { rallyFacts } from '../data/content.js'
import { credit, deskPhotos, pageBanners } from '../data/media.js'

export default function Rally() {
  return (
    <div>
      <section className="relative min-h-[320px] overflow-hidden bg-[#2a1810] text-paper md:min-h-[380px]">
        <img
          src={pageBanners.rally.src}
          alt={pageBanners.rally.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,165,116,0.25),_transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0a]/95 via-[#2a1810]/85 to-[#2a1810]/75" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-savanna/90">WRC · Safari Rally Kenya</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight md:text-5xl">
            The Safari still teaches — even when the service park moves.
          </h1>
          <p className="mt-6 max-w-2xl text-paper/80">
            The 2026 edition consolidated around Naivasha in the Great Rift Valley: twenty special stages across four
            days, competitive mileage beginning Thursday afternoon. That rhythm changes how fans road-trip and how teams
            sleep between loops.
          </p>
          <p className="mt-8 text-[11px] text-paper/35">{credit}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <article className="space-y-6 text-ink/80">
            <h2 className="font-display text-2xl font-bold text-ink">Why attrition is news</h2>
            <p>
              When Saturday turns mechanical, the leaderboard stops being a speed contest and becomes a survival
              ledger. Safari stages punish suspension choices, co-driver note precision, and service crew choreography —
              the television feed rarely shows the full parts inventory flying across the park.
            </p>
            <p>
              President Ruto’s office has signalled a funding transition toward private-sector anchoring after 2026,
              with names like KCB, Safaricom, SportsPesa, and Kenya Airways floated as partnership pillars. Follow the
              tender trail as closely as the stage splits — both decide whether the event’s scale holds.
            </p>
            <FigureImage
              src={deskPhotos.rally.src}
              alt={deskPhotos.rally.alt}
              aspect="aspect-[16/10]"
              className="py-4"
              caption={credit}
            />
            <h2 className="pt-4 font-display text-2xl font-bold text-ink">Spectating, done properly</h2>
            <p>
              Stand where marshals place you. The fesh-fesh looks harmless until a car appears at an angle you did not
              model. Carry water, a hat, and patience for dust that coats lenses in one passing car.
            </p>
          </article>

          <div className="space-y-6">
            <div className="rounded-xl border border-ink/10 bg-mist/50 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">Crew checklist</p>
              <ul className="mt-4 space-y-3 text-sm text-ink/75">
                {rallyFacts.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-clay" aria-hidden />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-gold/40 bg-paper p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">Results context</p>
              <p className="mt-3 text-sm text-ink/75">
                Takamoto Katsuta’s maiden WRC win in Kenya arrived after a reshuffled top order — useful reminder that
                Safari narratives age quickly. Always pair podium photos with the stage book from that year.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
