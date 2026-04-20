import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Chapter3() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const header = el.querySelectorAll('.chapter-label, .blu-divider, .chapter-headline, .chapter-subline')
      const steps  = el.querySelectorAll('.method-step')

      header.forEach((item) => {
        gsap.fromTo(item,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 85%', once: true },
          }
        )
      })

      gsap.fromTo(steps,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: 'power2.out',
          scrollTrigger: { trigger: steps[0], start: 'top 80%', once: true },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section id="chapter-3" className="chapter" ref={ref}>
      <div className="chapter-content chapter-content--center" style={{ maxWidth: '1100px', width: '100%' }}>
        <div className="chapter-label">Capitolo III · Il Metodo Favetta</div>
        <div className="blu-divider" style={{ margin: '0 auto 1.5rem' }} />

        <h2 className="chapter-headline">
          Un sistema,<br /><em>non un'intuizione.</em>
        </h2>

        <p className="chapter-subline" style={{ margin: '0 auto 3rem' }}>
          Tre fasi, un processo replicabile, risultati misurabili.
          Quello che separa un'agenzia seria da un social media manager alle prime armi.
        </p>

        <div className="method-steps">
          <article className="method-step">
            <div className="method-step__num">01</div>
            <h3 className="method-step__title">Ideazione dei video</h3>
            <p className="method-step__body">
              Ogni contenuto nasce da una strategia precisa. Studiamo il tuo pubblico,
              il tuo posizionamento e creiamo script progettati per convertire, non
              per inseguire trend.
            </p>
          </article>

          <article className="method-step">
            <div className="method-step__num">02</div>
            <h3 className="method-step__title">Registrazione &amp; editing</h3>
            <p className="method-step__body">
              Registriamo nei tuoi spazi o nel nostro studio di Treviso. Li montiamo
              con le tecniche di viralità affinate su milioni di visualizzazioni reali.
            </p>
          </article>

          <article className="method-step">
            <div className="method-step__num">03</div>
            <h3 className="method-step__title">Pubblicazione &amp; ottimizzazione</h3>
            <p className="method-step__body">
              Gestiamo calendario editoriale, distribuzione multicanale, A/B testing.
              Tu registri, noi trasformiamo ogni video in un asset che genera richieste.
            </p>
          </article>
        </div>

        <div style={{ marginTop: '3rem', pointerEvents: 'all' }}>
          <a href="/metodo" className="btn btn--ghost btn--large">
            Scopri il Metodo completo <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
