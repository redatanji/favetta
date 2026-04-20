import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function MetodoCta() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('.chapter-label, .blu-divider, .chapter-headline, .chapter-subline, .cta-final__actions, .garanzia')
      items.forEach((item, i) => {
        gsap.fromTo(item,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.9, delay: i * 0.08, ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 88%', once: true },
          }
        )
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section className="chapter" ref={ref}>
      <div className="chapter-content chapter-content--center cta-final" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="chapter-label" style={{ justifyContent: 'center' }}>
          Una garanzia rara in questo settore
        </div>
        <div className="blu-divider" style={{ margin: '0 auto 1.5rem' }} />

        <h2 className="chapter-headline">
          Virale o<br /><em>rimborsato.</em>
        </h2>

        <p className="chapter-subline" style={{ margin: '0 auto 1rem' }}>
          Se entro 90 giorni i tuoi video non generano risultati misurabili,
          ti rimborsiamo il fee. Senza discussioni, senza clausole nascoste.
        </p>

        <p className="chapter-subline" style={{ margin: '0 auto 2rem', fontSize: 'clamp(0.95rem, 1.4vw, 1.15rem)' }}>
          Possiamo farlo perché il metodo funziona. E se non funziona per te,
          è giusto che tu non paghi.
        </p>

        <div className="cta-final__actions">
          <a href="/contatti" className="btn btn--primary btn--large">
            Prenota una Call <span className="arrow">→</span>
          </a>
          <a href="/casi" className="btn btn--ghost btn--large">
            Vedi i casi studio
          </a>
        </div>

        <div className="cta-final__garanzie">
          <div className="garanzia">
            <span className="garanzia__dot" />
            <span>4 fasi testate</span>
          </div>
          <div className="garanzia">
            <span className="garanzia__dot" />
            <span>Un cliente per settore</span>
          </div>
          <div className="garanzia">
            <span className="garanzia__dot" />
            <span>Report mensili trasparenti</span>
          </div>
        </div>
      </div>
    </section>
  )
}
