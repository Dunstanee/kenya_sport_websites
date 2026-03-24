import { Link } from 'react-router-dom'
import { headlineTicker, venues } from '../data/content.js'
import { credit, deskPhotos, hero, venueStrip } from '../data/media.js'

const pillars = [
  {
    to: '/football',
    title: 'Football',
    blurb: 'FKF Premier League rhythms, derby weekends, and how Stars camps intersect with club schedules.',
    tag: 'Nyayo · Kasarani',
    photo: deskPhotos.football,
  },
  {
    to: '/rally',
    title: 'Safari & WRC',
    blurb: 'Service parks, stage character, and why Kenya still punishes the unprepared.',
    tag: 'Naivasha',
    photo: deskPhotos.rally,
  },
  {
    to: '/athletics',
    title: 'Athletics',
    blurb: 'Road races that start before dawn and track meets that fill Kasarani’s curves.',
    tag: 'Eldoret · Iten',
    photo: deskPhotos.athletics,
  },
  {
    to: '/team-sports',
    title: 'Rugby & courts',
    blurb: 'Kenya Cup weekends, KVF league nights, and school finals that outdraw some club gates.',
    tag: 'RFUEA · Kasarani gym',
    photo: deskPhotos.teamSports,
  },
  {
    to: '/school-events',
    title: 'School games & music',
    blurb: 'KSSSA knockouts, ball games circuits, and festival choirs judged on tone — not noise.',
    tag: 'Regionals → Nationals',
    photo: deskPhotos.school,
  },
  {
    to: '/news',
    title: 'News desk',
    blurb: 'Short briefs with dates and context — check primary sources before you quote them.',
    tag: 'Updated regularly',
    photo: deskPhotos.news,
  },
]

export default function Home() {
  return (
    <>
      <section className="grain relative min-h-[420px] overflow-hidden bg-forest text-paper md:min-h-[480px]">
        <img
          src={hero.home.src}
          alt={hero.home.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-forest/95 via-forest/88 to-forest-bright/80" />
        <div className="relative mx-auto flex max-w-6xl flex-col justify-end px-4 py-16 md:min-h-[480px] md:justify-center md:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-paper/55">Kenyan sport</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] md:text-6xl">
            From city stadia to Rift dust — one calendar, many stories.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-paper/80 md:text-lg">
            SportKe is built for readers who already know the difference between a derby week and a double-header
            Tuesday. We foreground venues, travel realities, and the school pipeline that feeds senior teams.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/news"
              className="rounded-md bg-clay px-5 py-3 text-sm font-semibold text-paper shadow-sm transition hover:bg-clay/90"
            >
              Read the wire
            </Link>
            <Link
              to="/school-events"
              className="rounded-md border border-paper/25 bg-transparent px-5 py-3 text-sm font-semibold text-paper hover:bg-paper/10"
            >
              School diary
            </Link>
          </div>
          <p className="mt-8 text-[11px] text-paper/40">{credit}</p>
        </div>
      </section>

      <div className="border-y border-ink/10 bg-ink text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between md:gap-8">
          {headlineTicker.map((item) => (
            <p key={item.label} className="text-sm md:flex-1">
              <span className="mr-2 rounded bg-paper/10 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-savanna">
                {item.label}
              </span>
              <span className="text-paper/85">{item.text}</span>
            </p>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">What we follow</h2>
            <p className="mt-2 max-w-xl text-ink/65">
              Six desks, one site. Pick a lane — each page carries schedules, vocabulary, and venue notes you can
              actually use.
            </p>
          </div>
          <p className="max-w-sm text-sm text-ink/50">
            No chatbot tone. If something reads like marketing fluff, send it back — we prefer plain sentences.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p) => (
            <li key={p.to}>
              <Link
                to={p.to}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-white shadow-[0_1px_0_rgba(12,15,13,0.04)] transition hover:border-forest/25 hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-mist">
                  <img
                    src={p.photo.src}
                    alt={p.photo.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-clay">{p.tag}</span>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink group-hover:text-forest">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-ink/65">{p.blurb}</p>
                  <span className="mt-5 text-sm font-semibold text-forest">Open desk →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-ink/10 bg-mist/60">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">Venues that anchor the week</h2>
          <p className="mt-2 max-w-2xl text-sm text-ink/60">
            When traffic and parking matter as much as kick-off time, it helps to know which gate families use — and
            which stand sings first.
          </p>
          <div className="mt-10 overflow-hidden rounded-xl border border-ink/10 shadow-sm">
            <div className="aspect-[21/9] max-h-[280px] bg-mist md:max-h-[320px]">
              <img
                src={venueStrip.src}
                alt={venueStrip.alt}
                className="h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="mt-10 overflow-x-auto rounded-xl border border-ink/10 bg-paper">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-ink/10 bg-white text-xs uppercase tracking-wider text-ink/45">
                <tr>
                  <th className="px-4 py-3 font-semibold">Venue</th>
                  <th className="px-4 py-3 font-semibold">Town</th>
                  <th className="px-4 py-3 font-semibold">Typical use</th>
                </tr>
              </thead>
              <tbody>
                {venues.map((v) => (
                  <tr key={v.name} className="border-b border-ink/5 last:border-0">
                    <td className="px-4 py-3 font-medium text-ink">{v.name}</td>
                    <td className="px-4 py-3 text-ink/70">{v.city}</td>
                    <td className="px-4 py-3 text-ink/65">{v.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-ink/45">{credit}</p>
        </div>
      </section>
    </>
  )
}
