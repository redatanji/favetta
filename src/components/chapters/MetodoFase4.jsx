import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function MetodoFase4() {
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
        <div className="chapter-label">Fase 04 · Distribuzione &amp; Ottimizzazione</div>
        <div className="blu-divider" />

        <h2 className="chapter-headline">
          Non basta pubblicare.<br /><em>Bisogna ottimizzare.</em>
        </h2>

        <p className="chapter-subline">
          Calendar editoriale, A/B testing, reporting mensile. La crescita non è magia.
        </p>

        <p className="chapter-body">
          La differenza tra un video che fa 2.000 views e uno che fa 200.000 spesso non
          è il contenuto. È <strong>quando pubblichi, come lo pubblichi, cosa fai nelle prime 2 ore</strong>.
          E soprattutto: cosa impari dai dati per il video successivo.
        </p>

        <p className="chapter-body">
          Ogni mese analizziamo cosa ha funzionato, cosa no, e perché. Iteriamo.
          Il metodo migliora ogni trenta giorni. Non sei tu a diventare più bravo — è il sistema che si calibra sul tuo pubblico.
        </p>

        <p className="chapter-body" style={{ marginBottom: '1rem' }}>
          Cosa facciamo in questa fase:
        </p>

        <ul className="fase-list">
          <li>Calendar editoriale multi-piattaforma (Instagram, TikTok, YouTube, LinkedIn)</li>
          <li>A/B testing su hook, thumbnail, descrizioni</li>
          <li>Community management sui commenti nelle prime 2 ore</li>
          <li>Coordinamento con campagne advertising per amplificare i top performer</li>
          <li>Report mensile con KPI chiari: views, engagement, richieste generate</li>
          <li>Revisione strategica trimestrale con Alessandro in persona</li>
        </ul>
      </div>
    </section>
  )
}
