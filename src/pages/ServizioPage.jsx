import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrollProgress from '../components/ScrollProgress'
import SiteFooter from '../components/SiteFooter'

gsap.registerPlugin(ScrollTrigger)

/**
 * Template pagina servizio singolo.
 * Struttura: Hero + Problema + Cosa offriamo + CTA
 *
 * Props richieste:
 *   - num (es. "01")
 *   - titleMain (riga 1 headline)
 *   - titleEm (riga 2 italic)
 *   - intro (paragrafo hero)
 *   - problema: { headline, headlineEm, body }
 *   - offerta: { headline, headlineEm, intro, list }
 *   - cta: { headline, headlineEm, subline }
 */
export default function ServizioPage(props) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('.chapter-label, .blu-divider, .chapter-headline, .chapter-subline, .chapter-body, .fase-list li, .cta-final__actions, .garanzia')
      items.forEach((item) => {
        gsap.fromTo(item,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 88%', once: true },
          }
        )
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <ScrollProgress />
      <div className="scroll-container" ref={ref}>

        {/* ═══ HERO ═══ */}
        <section className="chapter" style={{ paddingTop: '22vh' }}>
          <div className="chapter-content chapter-content--left">
            <div className="chapter-label">Servizio · {props.num}</div>
            <div className="blu-divider" />

            <h1 className="chapter-headline">
              {props.titleMain}<br /><em>{props.titleEm}</em>
            </h1>

            <p className="chapter-subline">{props.intro}</p>
          </div>
        </section>

        {/* ═══ PROBLEMA ═══ */}
        <section className="chapter">
          <div className="chapter-content chapter-content--right">
            <div className="chapter-label">Il problema</div>
            <div className="blu-divider" />

            <h2 className="chapter-headline">
              {props.problema.headline}<br /><em>{props.problema.headlineEm}</em>
            </h2>

            {props.problema.body.map((p, i) => (
              <p key={i} className="chapter-body" dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
        </section>

        {/* ═══ OFFERTA ═══ */}
        <section className="chapter">
          <div className="chapter-content chapter-content--left">
            <div className="chapter-label">Cosa facciamo</div>
            <div className="blu-divider" />

            <h2 className="chapter-headline">
              {props.offerta.headline}<br /><em>{props.offerta.headlineEm}</em>
            </h2>

            <p className="chapter-body">{props.offerta.intro}</p>

            <ul className="fase-list">
              {props.offerta.list.map((item, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="chapter">
          <div className="chapter-content chapter-content--center cta-final" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="chapter-label" style={{ justifyContent: 'center' }}>Iniziamo</div>
            <div className="blu-divider" style={{ margin: '0 auto 1.5rem' }} />

            <h2 className="chapter-headline">
              {props.cta.headline}<br /><em>{props.cta.headlineEm}</em>
            </h2>

            <p className="chapter-subline" style={{ margin: '0 auto 2rem' }}>
              {props.cta.subline}
            </p>

            <div className="cta-final__actions">
              <Link to="/contatti" className="btn btn--primary btn--large">
                Prenota una Call <span className="arrow">→</span>
              </Link>
              <Link to="/servizi" className="btn btn--ghost btn--large">
                Altri servizi
              </Link>
            </div>

            <div className="cta-final__garanzie">
              <div className="garanzia">
                <span className="garanzia__dot" />
                <span>Virale o rimborsato</span>
              </div>
              <div className="garanzia">
                <span className="garanzia__dot" />
                <span>Un cliente per settore</span>
              </div>
              <div className="garanzia">
                <span className="garanzia__dot" />
                <span>Sede fisica a Treviso</span>
              </div>
            </div>
          </div>
        </section>

      </div>
      <SiteFooter />
    </>
  )
}
