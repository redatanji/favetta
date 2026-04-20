# Favetta ADV — Sprint 01

Home completa del nuovo sito Favetta ADV. Stack, struttura e pattern
sono identici al repo Elammari (redatanji/elammari) con contenuti,
palette, tipografia e scena 3D adattati al brand Favetta.

## Stack

| Categoria     | Dipendenza              | Versione  |
|---------------|-------------------------|-----------|
| Build         | Vite                    | ^5.3      |
| UI            | React                   | ^18.3     |
| Routing       | react-router-dom        | ^7.14     |
| 3D engine     | three                   | ^0.167    |
| 3D React      | @react-three/fiber      | ^8.17     |
| 3D helpers    | @react-three/drei       | ^9.109    |
| Animazione    | gsap + ScrollTrigger    | ^3.12     |
| Smooth scroll | lenis                   | ^1.3      |

## Setup

```bash
npm install
npm run dev
```

Apre `http://localhost:5173`.

Per la build di produzione:

```bash
npm run build
npm run preview
```

## Struttura

```
favetta-adv/
├── index.html                    # entry HTML, font Fraunces + Inter
├── package.json
├── vite.config.js
├── public/
│   └── models/                   # GLB 3D (vuota, da popolare)
└── src/
    ├── main.jsx                  # mount React + BrowserRouter
    ├── App.jsx                   # routing 7-route + Lenis + canvas fisso
    ├── lib/
    │   └── lenis.js              # singleton Lenis helper
    ├── components/
    │   ├── CustomCursor.jsx      # cursore dot+ring, disabilitato su touch
    │   ├── LoadingScreen.jsx     # preloader 2.3s con 4 frasi narrative
    │   ├── Navbar.jsx            # 5 link + CTA "Prenota Call"
    │   ├── PageTransition.jsx    # fade 0.6s tra route
    │   ├── Scene3D.jsx           # canvas R3F + smartphone procedurale + rig
    │   ├── ScrollProgress.jsx    # indicatore verticale destra
    │   ├── SiteFooter.jsx        # footer 4 colonne
    │   └── chapters/
    │       ├── Chapter1.jsx      # Hero + stats grid
    │       ├── Chapter2.jsx      # Problema (right-aligned)
    │       ├── Chapter3.jsx      # Metodo in 3 step
    │       ├── Chapter4.jsx      # Case studies row-hover
    │       ├── Chapter5.jsx      # Sede + gallery mosaico
    │       └── Chapter6.jsx      # CTA finale + garanzie
    ├── pages/
    │   └── Home.jsx              # orchestra i 6 chapter
    └── styles/
        └── global.css            # tutti i token, pattern, responsive
```

## Cose da sapere prima di iniziare

### 1. Il modello 3D è PROCEDURALE, non GLB

In `src/components/Scene3D.jsx` il componente `<SmartphoneModel />` costruisce
uno smartphone con geometrie Three.js base (`boxGeometry`, `planeGeometry`,
`cylinderGeometry`). Lo schermo è una `CanvasTexture` generata on-the-fly con
un pattern UI fittizio (video play button, chart ascendente, card).

**Questo è uno starting point.** Quando sceglierete un modello `.glb` da
Sketchfab (suggerito nel design system: smartphone moderno low-poly CC-BY),
va messo in `public/models/smartphone.glb` e `Scene3D.jsx` va modificato così:

```jsx
import { useGLTF } from '@react-three/drei'

function SmartphoneModel() {
  const { scene } = useGLTF('/models/smartphone.glb')
  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
  }, [scene])
  return <primitive object={scene} scale={1} position={[0, 0, 0]} />
}

useGLTF.preload('/models/smartphone.glb')
```

### 2. La gallery sede ha PLACEHOLDER gradient

In `Chapter5.jsx` i 4 item della gallery sono `<div>` con gradient blu come
background. Quando arriveranno le foto vere della sede Favetta, sostituire
ciascun div con:

```jsx
<div
  className="sede-gallery__item"
  style={{ backgroundImage: 'url(/images/sede-1.webp)' }}
>
  <span className="sede-gallery__tag">Sala attesa</span>
</div>
```

Foto suggerite: 1200×1500px in formato WebP, peso < 150KB ciascuna.

### 3. Solo la Home è implementata

Le route `/metodo`, `/servizi`, `/casi`, `/agenzia`, `/blog`, `/contatti`
mostrano un placeholder "Sprint 02 · In arrivo". Sono gestite in `App.jsx`
dal componente `<PagePlaceholder />` — sostituirle con pagine vere
seguendo la sitemap nel design system.

### 4. Social link Instagram è REALE, gli altri sono fake

Nel `SiteFooter.jsx` solo il link Instagram punta all'account vero
(`favetta_adv`). Gli altri (LinkedIn, YouTube, Facebook) sono `href="#"` —
quando l'agenzia darà URL reali, sostituire. **Non lasciarli link finti online**:
è stato uno dei problemi segnalati sul sito attuale.

## Pattern chiave da rispettare negli Sprint successivi

### Canvas 3D persistente

Il `<Canvas>` di R3F è inizializzato UNA SOLA VOLTA in `App.jsx` dentro
`.canvas-container`. NON creare un nuovo Canvas per pagina. Per le
pagine successive aggiungi un nuovo `CameraRigXXX` in `Scene3D.jsx` e un
nuovo modello `.glb` condizionato alla route:

```jsx
function SceneContent({ pathname }) {
  const isHome    = pathname === '/'
  const isMetodo  = pathname === '/metodo'

  return (
    <>
      {isHome   && <CameraRigHome />}
      {isMetodo && <CameraRigMetodo />}
      {/* ... */}
      {isHome   && <SmartphoneModel />}
      {isMetodo && <MonitorModel />}
    </>
  )
}
```

### Reveal pattern per i chapter

Ogni chapter segue lo stesso schema in `useEffect`:

1. `gsap.context(...)` per cleanup automatico
2. Entrance timeline con `delay: 2.5` (solo primo chapter della pagina)
3. `ScrollTrigger` con `scrub: true` per animazioni guidate dallo scroll
4. Return `ctx.revert()` per cleanup

Questo pattern è in tutti i chapter attuali. Replicarlo per ogni nuovo.

### Tipografia hero

Pattern "riga sobria + riga italic accent":

```jsx
<h2 className="chapter-headline">
  Riga sobria<br /><em>riga accent</em>
</h2>
```

Dove `<em>` diventa automaticamente italic + colore `--blu-accent` grazie al CSS.

## Deploy su Vercel

```bash
npm run build
```

Poi da Vercel CLI:

```bash
vercel --prod
```

Oppure connetti il repo GitHub a Vercel — rileva automaticamente Vite e fa
il deploy on push.

Il file `vercel.json` qui sotto (da aggiungere quando vuoi) risolve il
problema del refresh su route SPA:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

## Accessibilità implementata

- `prefers-reduced-motion`: disabilita Lenis, camera rig 3D, animazioni CSS
- `hover: none`: disabilita cursore custom su touch
- `<SceneErrorBoundary>`: fallback silenzioso se WebGL fallisce
- Contrasti WCAG AA (paper/ink 15.6:1, off-white/ink 17.8:1)
- `aria-label` su navbar e canvas

## Performance note

- `dpr={[1, 1.5]}` sul Canvas (non retina piena)
- React.lazy su Home (anche se per ora è una sola pagina lazy)
- Font preconnect + display=swap in index.html
- `pointer-events: none` sui chapter, `pointer-events: all` solo su CTA/link

## Dove intervenire dopo

1. **Testare in locale** (`npm install && npm run dev`), verificare che
   smartphone procedurale gira, chapter reveal funzionano, navbar risponde.
2. **Scegliere e acquistare 4 modelli GLB** da Sketchfab (smartphone,
   monitor studio, laptop, camera video) — vedi Sezione 05 del design system.
3. **Ricevere foto sede** da Favetta, inserirle nella gallery di Chapter5.
4. **Validare il copy** dei chapter con Alessandro/Riccardo.
5. **Procedere con Sprint 02**: pagina `/metodo` e pagina `/agenzia`.

---

Progetto avviato su base **Elammari** (redatanji) · Design System v1.0 · Aprile 2026
