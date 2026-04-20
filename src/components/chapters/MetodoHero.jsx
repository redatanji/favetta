import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function MetodoHero() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('.chapter-label, .blu-divider, .chapter-headline, .chapter-subline, .chapter-body')
      gsap.set(items, { opacity: 1, y: 0 })

      const tl = gsap.timeline({ delay: 0.3 })
      tl.fromTo(items,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: 'power2.out' }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section className="chapter" ref={ref} style={{ paddingTop: '22vh' }}>
      <div className="chapter-content chapter-content--left">
        <div className="chapter-label">Il Metodo Favetta · Manifesto</div>
        <div className="blu-divider" />

        <h1 className="chapter-headline">
          Un sistema,<br /><em>non un'intuizione.</em>
        </h1>

        <p className="chapter-subline">
          Il marketing che funziona non è fortuna. È un processo replicabile,
          testato su milioni di visualizzazioni e decine di migliaia di euro
          generati per i nostri clienti.
        </p>

        <p className="chapter-body">
          Per anni abbiamo visto imprenditori come te <strong>buttare via budget</strong> dietro
          agenzie improvvisate, social media manager alle prime armi, gurus da LinkedIn
          che promettevano la luna. Risultato? Engagement zero, clienti zero, fatturato fermo.
        </p>

        <p className="chapter-body">
          Così abbiamo deciso di costruire un metodo. <strong>Quattro fasi</strong>. Zero improvvisazione.
          Ogni passo documentato. Ogni numero tracciato. Ogni decisione basata su dati, non su sensazioni.
        </p>

        <p className="chapter-body">
          E ora funziona così bene che offriamo una garanzia:
          <strong> virale o rimborsato</strong>.
        </p>
      </div>
    </section>
  )
}
