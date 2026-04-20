import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Chapter1() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const label    = el.querySelector('.chapter-label')
      const divider  = el.querySelector('.blu-divider')
      const headline = el.querySelector('.chapter-headline')
      const subline  = el.querySelector('.chapter-subline')
      const cta      = el.querySelector('.hero-cta')
      const stats    = el.querySelectorAll('.stat-item')
      const hint     = el.querySelector('.hero-scroll-hint')

      // Visibilità default garantita
      gsap.set([label, divider, headline, subline, cta, ...stats, hint], {
        opacity: 1, y: 0, x: 0, scaleX: 1,
      })

      // Entrance timeline (delay 2.5s per dare spazio al loading)
      const tl = gsap.timeline({ delay: 2.5 })
      tl.fromTo(label,    { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' })
        .fromTo(divider,  { scaleX: 0 },          { scaleX: 1, duration: 0.55, ease: 'power2.inOut', transformOrigin: 'left' }, '-=0.35')
        .fromTo(headline, { opacity: 0, y: 44 },  { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, '-=0.35')
        .fromTo(subline,  { opacity: 0, y: 20 },  { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' }, '-=0.55')
        .fromTo(cta,      { opacity: 0, y: 20 },  { opacity: 1, y: 0, duration: 0.75 }, '-=0.5')
        .fromTo(stats,    { opacity: 0, y: 20 },  { opacity: 1, y: 0, stagger: 0.12, duration: 0.7 }, '-=0.4')
        .fromTo(hint,     { opacity: 0 },          { opacity: 1, duration: 0.8 }, '-=0.3')

      // Scroll-out parallax
      gsap.to(el.querySelector('.chapter-content'), {
        opacity: 0, y: -80,
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end:   '40% top',
          scrub: true,
        },
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="chapter-1"
      className="chapter"
      ref={ref}
      style={{ justifyContent: 'flex-start', paddingTop: '22vh' }}
    >
      <div className="chapter-content chapter-content--left">
        <div className="chapter-label">Capitolo I · Treviso, Italia</div>
        <div className="blu-divider" />

        <h1 className="chapter-headline">
          Marketing che porta<br /><em>clienti veri.</em>
        </h1>

        <p className="chapter-subline">
          Siamo un'agenzia di marketing con sede a Treviso.
          Non vendiamo like, visualizzazioni o promesse.
          Vendiamo un sistema che trasforma il tuo brand in una macchina di acquisizione clienti.
        </p>

        <div className="hero-cta" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <a href="/contatti" className="btn btn--primary btn--large">
            Prenota una Call <span className="arrow">→</span>
          </a>
          <a href="/metodo" className="btn btn--ghost btn--large">
            Scopri il Metodo
          </a>
        </div>

        <div className="stat-grid">
          <div className="stat-item">
            <div className="stat-number">
              3<span className="stat-number-suffix">M+</span>
            </div>
            <div className="stat-label">Visualizzazioni<br />generate per i clienti</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              120<span className="stat-number-suffix">+</span>
            </div>
            <div className="stat-label">Richieste qualificate<br />in 60 giorni</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              27<span className="stat-number-suffix">K€</span>
            </div>
            <div className="stat-label">Venduti in 30 giorni<br />da un solo cliente</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">
              1<span className="stat-number-suffix">/settore</span>
            </div>
            <div className="stat-label">Lavoriamo con<br />un solo cliente per categoria</div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>Scroll per scoprire</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
