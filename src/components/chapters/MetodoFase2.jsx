import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function MetodoFase2() {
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
      <div className="chapter-content chapter-content--left">
        <div className="chapter-label">Fase 02 · Ideazione</div>
        <div className="blu-divider" />

        <h2 className="chapter-headline">
          Ogni contenuto nasce<br /><em>da una strategia.</em>
        </h2>

        <p className="chapter-subline">
          Niente "pubblichiamo e vediamo". Ogni video ha un obiettivo misurabile.
        </p>

        <p className="chapter-body">
          Nella Fase 02 trasformiamo la strategia in <strong>contenuto concreto</strong>. Non ci
          interessa cavalcare trend o fare viralità fine a sé stessa: ci interessa che
          ogni video porti il tuo pubblico un passo più vicino all'acquisto.
        </p>

        <p className="chapter-body" style={{ marginBottom: '1rem' }}>
          Cosa facciamo:
        </p>

        <ul className="fase-list">
          <li>Scrittura degli script con hook calibrati al feed algorithm</li>
          <li>Storytelling costruito su formule testate su 3M+ views</li>
          <li>Topic strategy mensile coordinata tra organico e ads</li>
          <li>Call-to-action soft (organico) e hard (campagne)</li>
          <li>Preparazione shot list per il giorno delle riprese</li>
        </ul>
      </div>
    </section>
  )
}
