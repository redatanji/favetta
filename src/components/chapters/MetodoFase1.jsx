import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function MetodoFase1() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('.chapter-label, .blu-divider, .chapter-headline, .chapter-subline, .chapter-body, .fase-list li')
      items.forEach((item) => {
        gsap.fromTo(item,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 85%', once: true },
          }
        )
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section className="chapter" ref={ref}>
      <div className="chapter-content chapter-content--right">
        <div className="chapter-label">Fase 01 · Analisi</div>
        <div className="blu-divider" />

        <h2 className="chapter-headline">
          Prima capiamo<br /><em>chi sei davvero.</em>
        </h2>

        <p className="chapter-subline">
          I primi 15 giorni non produciamo nemmeno un contenuto. Studiamo.
        </p>

        <p className="chapter-body">
          Niente metodo funziona se parte da un brief generico. Per questo la Fase 01
          è un'immersione profonda nel tuo business: <strong>chi sei, cosa vendi, a chi vendi,
          come ti percepiscono e soprattutto come si comporta chi sta già comprando da te</strong>.
        </p>

        <p className="chapter-body" style={{ marginBottom: '1rem' }}>
          Al termine della fase ricevi un documento strategico che include:
        </p>

        <ul className="fase-list">
          <li>Mappatura del pubblico ideale (buyer persona + pain points)</li>
          <li>Analisi dei 3 competitor principali e della loro strategia contenuti</li>
          <li>Posizionamento differenziante sul mercato</li>
          <li>Angle narrativi per i video</li>
          <li>Keyword strategy per la SEO organica</li>
          <li>Piano editoriale dei primi 90 giorni</li>
        </ul>
      </div>
    </section>
  )
}
