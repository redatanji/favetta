import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ScrollProgress from '../components/ScrollProgress'
import SiteFooter from '../components/SiteFooter'

gsap.registerPlugin(ScrollTrigger)

const SERVIZI = [
  {
    num: '01',
    slug: 'video-marketing',
    title: 'Video Marketing',
    titleEm: 'organico.',
    desc: 'Un video alla settimana. Zero. Dieci. Cento. Quanti ne servono per trasformare il tuo brand in una macchina di acquisizione gratuita.',
    tags: ['Instagram', 'TikTok', 'YouTube', 'Reels'],
  },
  {
    num: '02',
    slug: 'campagne-ads',
    title: 'Campagne Ads',
    titleEm: 'che vendono.',
    desc: 'Meta, Google, TikTok, LinkedIn. Campagne pensate per generare richieste qualificate, non per gonfiare like.',
    tags: ['Meta', 'Google', 'TikTok', 'LinkedIn'],
  },
  {
    num: '03',
    slug: 'strategia-360',
    title: 'Strategia',
    titleEm: '360°.',
    desc: 'Pacchetto completo per aziende strutturate. Branding, contenuti, ads, funnel, CRM. Tutto integrato, tutto coordinato.',
    tags: ['Branding', 'Funnel', 'CRM', 'Automazione'],
  },
  {
    num: '04',
    slug: 'sito-e-funnel',
    title: 'Sito &',
    titleEm: 'funnel.',
    desc: 'Siti web performanti, landing page ad alta conversione, funnel di vendita. Dove i tuoi visitatori diventano clienti.',
    tags: ['Web Design', 'Landing', 'Funnel', 'SEO'],
  },
]

export default function Servizi() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const header = el.querySelectorAll('.chapter-label, .blu-divider, .chapter-headline, .chapter-subline')
      const cards  = el.querySelectorAll('.servizio-card')

      header.forEach((item) => {
        gsap.fromTo(item,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 85%', once: true },
          }
        )
      })

      gsap.fromTo(cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out',
          scrollTrigger: { trigger: cards[0], start: 'top 80%', once: true },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <ScrollProgress />
      <div className="scroll-container">
        <section className="chapter" ref={ref} style={{ paddingTop: '22vh', minHeight: 'auto', paddingBottom: '8rem' }}>
          <div className="chapter-content" style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
            <div className="chapter-label">Servizi · Cosa offriamo</div>
            <div className="blu-divider" />

            <h1 className="chapter-headline">
              Un ecosistema<br /><em>completo.</em>
            </h1>

            <p className="chapter-subline" style={{ maxWidth: '620px' }}>
              Quattro aree d'intervento, un'unica strategia. Scegli il punto d'ingresso.
              Noi costruiamo il sistema che porta clienti.
            </p>

            <div className="servizi-grid">
              {SERVIZI.map((s) => (
                <Link key={s.slug} to={`/servizi/${s.slug}`} className="servizio-card">
                  <div className="servizio-card__num">{s.num}</div>
                  <h2 className="servizio-card__title">
                    {s.title} <em>{s.titleEm}</em>
                  </h2>
                  <p className="servizio-card__desc">{s.desc}</p>
                  <div className="servizio-card__tags">
                    {s.tags.map((t) => (
                      <span key={t} className="servizio-card__tag">{t}</span>
                    ))}
                  </div>
                  <span className="servizio-card__cta">
                    Scopri di più <span>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
      <SiteFooter />
    </>
  )
}
