import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Chapter6() {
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
    <section id="chapter-6" className="chapter" ref={ref}>
      <div className="chapter-content chapter-content--center cta-final" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="chapter-label" style={{ justifyContent: 'center' }}>
          Capitolo VI · Iniziamo
        </div>
        <div className="blu-divider" style={{ margin: '0 auto 1.5rem' }} />

        <h2 className="chapter-headline">
          Il prossimo<br /><em>caso studio</em><br />potresti essere tu.
        </h2>

        <p className="chapter-subline" style={{ margin: '0 auto 1rem' }}>
          Una call di 30 minuti, zero obblighi. Analizziamo il tuo business,
          capiamo se possiamo aiutarti. Se non possiamo, te lo diciamo.
        </p>

        <div className="cta-final__actions">
          <a href="/contatti" className="btn btn--primary btn--large">
            Prenota la tua Call <span className="arrow">→</span>
          </a>
          <a href="https://wa.link/jvulty" target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--large">
            WhatsApp
          </a>
        </div>

        <div className="cta-final__garanzie">
          <div className="garanzia">
            <span className="garanzia__dot" />
            <span>Garanzia "Virale o rimborsato"</span>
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
  )
}
