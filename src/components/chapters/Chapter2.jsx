import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Chapter2() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('.chapter-label, .blu-divider, .chapter-headline, .chapter-subline, .chapter-body')

      items.forEach((item) => {
        gsap.fromTo(item,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              once: true,
            },
          }
        )
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section id="chapter-2" className="chapter" ref={ref}>
      <div className="chapter-content chapter-content--right">
        <div className="chapter-label">Capitolo II · Il problema</div>
        <div className="blu-divider" />

        <h2 className="chapter-headline">
          Se il tuo marketing<br /><em>non porta clienti.</em>
        </h2>

        <p className="chapter-subline">
          È tempo di cambiare strategia.
        </p>

        <p className="chapter-body">
          Ogni giorno migliaia di imprenditori come te <strong>buttano budget in
          pubblicità</strong> senza vedere un vero ritorno. I costi delle ads aumentano,
          la competizione è spietata, e la tua azienda diventa dipendente da Meta
          e Google per sopravvivere.
        </p>

        <p className="chapter-body">
          Ti sei affidato a un'agenzia generica — o peggio, a un social media manager
          alle prime armi che ti garantiva successo assicurato. Hai pagato centinaia,
          migliaia di euro, hai seguito tutti i consigli: pubblica ogni giorno, segui
          i trend, scrivi caption accattivanti.
        </p>

        <p className="chapter-body">
          <strong>E le vendite non sono aumentate.</strong> Perché fare contenuti senza
          strategia è come sparare alla cieca sperando di colpire il bersaglio.
        </p>
      </div>
    </section>
  )
}
