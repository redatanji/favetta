import { Routes, Route, useLocation, Link } from 'react-router-dom'
import { useEffect, useRef, lazy, Suspense, Component } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Navbar         from './components/Navbar'
import CustomCursor   from './components/CustomCursor'
import PageTransition from './components/PageTransition'
import Scene3D        from './components/Scene3D'
import { setLenis, clearLenis } from './lib/lenis'

gsap.registerPlugin(ScrollTrigger)

/* ─── Lazy page chunks ─────────────────────────────────────
   Sprint 01: Home completa
   Sprint 02: Metodo, Servizi + 4 sotto-pagine servizi
   Le altre route restano placeholder.
   ────────────────────────────────────────────────────────── */
const Home                       = lazy(() => import('./pages/Home'))
const Metodo                     = lazy(() => import('./pages/Metodo'))
const Servizi                    = lazy(() => import('./pages/Servizi'))
const ServizioVideoMarketing     = lazy(() => import('./pages/ServizioVideoMarketing'))
const ServizioCampagneAds        = lazy(() => import('./pages/ServizioCampagneAds'))
const ServizioStrategia360       = lazy(() => import('./pages/ServizioStrategia360'))
const ServizioSitoFunnel         = lazy(() => import('./pages/ServizioSitoFunnel'))

/* Placeholder per le altre route — TODO sprint successivi */
const PagePlaceholder = ({ title }) => (
  <div style={{
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6rem 2rem',
    pointerEvents: 'all',
  }}>
    <div style={{ textAlign: 'center', maxWidth: '620px' }}>
      <p style={{
        fontSize: '0.68rem',
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: 'var(--blu-accent)',
        marginBottom: '1.5rem',
      }}>Sprint 02 · In arrivo</p>
      <h1 style={{
        fontFamily: 'var(--serif)',
        fontSize: 'clamp(2.4rem, 5vw, 4rem)',
        lineHeight: 1.05,
        marginBottom: '1.5rem',
        color: 'var(--off-white)',
      }}>{title}</h1>
      <p style={{
        color: 'rgba(251, 250, 246, 0.6)',
        fontSize: '1.05rem',
        lineHeight: 1.6,
      }}>
        Questa pagina sarà completata negli sprint successivi.
        Torna alla <Link to="/" style={{ color: 'var(--blu-accent)', textDecoration: 'underline' }}>Home</Link> per navigare.
      </p>
    </div>
  </div>
)

/* ─── Error boundary for the 3-D canvas ──────────────────── */
class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }
  static getDerivedStateFromError(error) {
    return { error }
  }
  componentDidCatch(error, info) {
    // Log per debug — in produzione si può silenziare
    if (import.meta.env.DEV) {
      console.warn('[Scene3D] disabled due to error:', error.message)
    }
  }
  render() {
    if (this.state.error) return null   // silent fail — 3D is progressive enhancement
    return this.props.children
  }
}

/* ─── App ────────────────────────────────────────────────── */
export default function App() {
  const location = useLocation()
  const lenisRef = useRef(null)
  const tickRef  = useRef(null)

  /* ── Lenis: initialise once on mount ── */
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return  // niente smooth scroll per chi preferisce movimento ridotto

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      infinite: false,
    })

    lenisRef.current = lenis
    setLenis(lenis)

    // Keep ScrollTrigger in sync with every Lenis scroll tick
    lenis.on('scroll', ScrollTrigger.update)

    // Drive Lenis from GSAP's RAF so both share the same clock
    const tick = (time) => lenis.raf(time * 1000)
    tickRef.current = tick
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
      tickRef.current  = null
      clearLenis()
    }
  }, [])

  /* ── Route change: scroll to top + refresh triggers ── */
  useEffect(() => {
    const lenis = lenisRef.current
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }

    // Defer ScrollTrigger.refresh() by one frame so React has committed
    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(raf)
  }, [location.pathname])

  return (
    <>
      {/* Overlay globali */}
      <div className="grain"    aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <CustomCursor />

      {/* Fixed 3-D canvas — always present across all routes */}
      <div className="canvas-container" aria-hidden="true">
        <SceneErrorBoundary>
          <Scene3D />
        </SceneErrorBoundary>
      </div>

      <Navbar />

      <PageTransition key={location.pathname}>
        <Suspense fallback={null}>
          <Routes location={location}>
            <Route path="/"          element={<Home />} />
            <Route path="/metodo"    element={<Metodo />} />
            <Route path="/servizi"   element={<Servizi />} />
            <Route path="/servizi/video-marketing" element={<ServizioVideoMarketing />} />
            <Route path="/servizi/campagne-ads"    element={<ServizioCampagneAds />} />
            <Route path="/servizi/strategia-360"   element={<ServizioStrategia360 />} />
            <Route path="/servizi/sito-e-funnel"   element={<ServizioSitoFunnel />} />
            <Route path="/casi"      element={<PagePlaceholder title="Case Studies" />}         />
            <Route path="/agenzia"   element={<PagePlaceholder title="L'Agenzia" />}            />
            <Route path="/blog"      element={<PagePlaceholder title="Dal nostro blog" />}      />
            <Route path="/contatti"  element={<PagePlaceholder title="Contatti" />}             />
          </Routes>
        </Suspense>
      </PageTransition>
    </>
  )
}
