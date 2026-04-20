import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Le 4 foto scelte per il mosaico home, le più rappresentative.
   Le altre 2 (lounge-poltrona-verde, corridoio-bianco) sono riservate
   alla pagina /agenzia che le userà nella gallery estesa. */
const GALLERY_ITEMS = [
  { src: '/images/sede/01-sala-riunioni-blu.png', tag: 'Sala riunioni' },
  { src: '/images/sede/06-ingresso.png',           tag: 'Ingresso' },
  { src: '/images/sede/05-lounge-parete-fiori.png', tag: 'Lounge ricevimento' },
  { src: '/images/sede/04-open-space.png',         tag: 'Open space' },
]

export default function Chapter5() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const text    = el.querySelectorAll('.chapter-label, .blu-divider, .chapter-headline, .chapter-subline, .sede-info__block, .sede-cta')
      const gallery = el.querySelectorAll('.sede-gallery__item')

      text.forEach((item) => {
        gsap.fromTo(item,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 85%', once: true },
          }
        )
      })

      gsap.fromTo(gallery,
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1, scale: 1, duration: 1, stagger: 0.12, ease: 'power2.out',
          scrollTrigger: { trigger: el.querySelector('.sede-gallery'), start: 'top 80%', once: true },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section id="chapter-5" className="chapter" ref={ref}>
      <div className="chapter-content" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div className="sede-grid">
          <div>
            <div className="chapter-label">Capitolo V · L'agenzia</div>
            <div className="blu-divider" />

            <h2 className="chapter-headline">
              Una sede vera.<br /><em>Un team in carne e ossa.</em>
            </h2>

            <p className="chapter-subline">
              Non siamo un freelance con un logo. Favetta ADV ha una sede fisica
              in centro a Treviso, un team strutturato, clienti che vengono a trovarci in ufficio.
              Il marketing serio si costruisce guardandosi in faccia.
            </p>

            <div className="sede-info">
              <div className="sede-info__block">
                <p className="sede-info__label">Indirizzo</p>
                <p className="sede-info__val">Via Dotti, 59<br />31100 Treviso</p>
              </div>
              <div className="sede-info__block">
                <p className="sede-info__label">Orari</p>
                <p className="sede-info__val">Lun–Ven<br />9:00 – 18:30</p>
              </div>
              <div className="sede-info__block">
                <p className="sede-info__label">Team</p>
                <p className="sede-info__val">7 persone<br />tutte in sede</p>
              </div>
              <div className="sede-info__block">
                <p className="sede-info__label">Fondata</p>
                <p className="sede-info__val">2023<br />Treviso</p>
              </div>
            </div>

            <div className="sede-cta" style={{ marginTop: '2rem' }}>
              <a href="/agenzia" className="btn btn--ghost">
                Conosci il team <span className="arrow">→</span>
              </a>
            </div>
          </div>

          <div className="sede-gallery">
            {GALLERY_ITEMS.map((item, i) => (
              <div
                key={i}
                className="sede-gallery__item"
                style={{ backgroundImage: `url(${item.src})` }}
              >
                <div className="sede-gallery__overlay" />
                <span className="sede-gallery__tag">{item.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
