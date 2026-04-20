import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CASES = [
  {
    num: '01',
    slug: 'un-sogno-verde',
    name: 'Un Sogno Verde',
    sector: 'Prodotto · Giardinaggio',
    thumb: '/images/casi/un-sogno-verde.png',
    metric: '+27.000€',
    metricLabel: 'in 60 giorni',
    badge: 'Video organico',
  },
  {
    num: '02',
    slug: 'family-jobs',
    name: 'Family Jobs',
    sector: 'Servizi · Ricerca badanti',
    thumb: '/images/casi/family-jobs.png',
    metric: '120+',
    metricLabel: 'richieste qualificate',
    badge: 'Lead generation',
  },
  {
    num: '03',
    slug: 'ae-bronse',
    name: 'Ae Bronse',
    sector: 'Ristorazione · Eventi',
    thumb: '/images/casi/ae-bronse.png',
    metric: '€0,04',
    metricLabel: 'per clic',
    badge: 'Meta Ads',
  },
  {
    num: '04',
    slug: 'favetta-real-estate',
    name: 'Favetta Real Estate',
    sector: 'Immobiliare · Treviso',
    thumb: '/images/casi/favetta-real-estate.png',
    metric: 'AI',
    metricLabel: 'sistema integrato',
    badge: 'Home Tour',
  },
]

export default function Chapter4() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const header = el.querySelectorAll('.chapter-label, .blu-divider, .chapter-headline, .chapter-subline')
      const cards  = el.querySelectorAll('.case-card')

      header.forEach((item) => {
        gsap.fromTo(item,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 85%', once: true },
          }
        )
      })

      gsap.fromTo(cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power2.out',
          scrollTrigger: { trigger: cards[0], start: 'top 80%', once: true },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section id="chapter-4" className="chapter" ref={ref}>
      <div className="chapter-content" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div className="chapter-label">Capitolo IV · Case Studies</div>
        <div className="blu-divider" />

        <h2 className="chapter-headline">
          Chi ha lavorato<br /><em>con noi.</em>
        </h2>

        <p className="chapter-subline">
          Non abbiamo decine di clienti. Ne abbiamo pochi, selezionati,
          uno per settore. Questi sono i risultati, misurati.
        </p>

        <div className="case-grid">
          {CASES.map((c) => (
            <a key={c.slug} href={`/casi/${c.slug}`} className="case-card">
              <div className="case-card__thumb">
                <img src={c.thumb} alt={`Caso studio ${c.name}`} loading="lazy" />
                <div className="case-card__play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <span className="case-card__badge">{c.badge}</span>
              </div>

              <div className="case-card__info">
                <div className="case-card__header">
                  <span className="case-card__num">— {c.num}</span>
                  <span className="case-card__sector">{c.sector}</span>
                </div>
                <h3 className="case-card__name">{c.name}</h3>
                <div className="case-card__metric">
                  <span className="case-card__metric-num">{c.metric}</span>
                  <span className="case-card__metric-label">{c.metricLabel}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3.5rem', pointerEvents: 'all' }}>
          <a href="/casi" className="btn btn--ghost">
            Tutti i case studies <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
