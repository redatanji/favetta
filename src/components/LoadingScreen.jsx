import { useState, useEffect } from 'react'

const PHRASES = [
  'Analizziamo il brand',
  'Costruiamo il metodo',
  'Generiamo richieste',
  'Pronti',
]

export default function LoadingScreen() {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    // Cicla le frasi ogni ~550ms per 4 cicli = 2.2s totali
    const interval = setInterval(() => {
      setPhraseIdx((i) => {
        if (i >= PHRASES.length - 1) {
          clearInterval(interval)
          return i
        }
        return i + 1
      })
    }, 550)

    // Fade out dopo 2.3s
    const doneTimer = setTimeout(() => setDone(true), 2300)

    return () => {
      clearInterval(interval)
      clearTimeout(doneTimer)
    }
  }, [])

  return (
    <div className={`loading-screen ${done ? 'is-done' : ''}`}>
      <div className="loading-logo">
        Favetta<span>ADV</span>
      </div>
      <div className="loading-bar-track">
        <div className="loading-bar-fill" />
      </div>
      <p className="loading-text">{PHRASES[phraseIdx]}</p>
    </div>
  )
}
