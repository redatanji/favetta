import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function MetodoFase3() {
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
        <div className="chapter-label">Fase 03 · Produzione</div>
        <div className="blu-divider" />

        <h2 className="chapter-headline">
          Tu registri.<br /><em>Noi facciamo il resto.</em>
        </h2>

        <p className="chapter-subline">
          Riprese nel nostro studio di Treviso, editing con tecniche testate su milioni di views.
        </p>

        <p className="chapter-body">
          La Fase 03 è dove la maggior parte delle agenzie fallisce. Hanno script perfetti
          ma non sanno girare. Sanno girare ma non sanno montare. Sanno montare ma non
          capiscono che <strong>l'editing per TikTok è diverso da quello per Instagram, e da quello per YouTube</strong>.
        </p>

        <p className="chapter-body">
          Noi abbiamo un team in-house, uno studio attrezzato, e una libreria di tecniche
          di editing raffinate su progetti che hanno generato oltre 3 milioni di visualizzazioni.
          Non improvvisiamo: abbiamo un playbook.
        </p>

        <p className="chapter-body" style={{ marginBottom: '1rem' }}>
          Cosa include:
        </p>

        <ul className="fase-list">
          <li>Riprese in studio Treviso (o coaching remoto per chi preferisce)</li>
          <li>Audio pulito, illuminazione professionale, multicam</li>
          <li>Editing rapido, ritmato, ottimizzato per retention</li>
          <li>Grafica e sottotitoli a cura nostra</li>
          <li>Adattamento multi-formato (9:16, 1:1, 16:9)</li>
          <li>Consegna entro 72h dalla ripresa</li>
        </ul>
      </div>
    </section>
  )
}
