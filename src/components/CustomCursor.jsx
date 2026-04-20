import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    // Disable on touch devices
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    if (isTouch) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx, ry = my

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      // Dot segue veloce
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`
    }

    // Ring segue con lerp (smooth)
    let rafId
    const tick = () => {
      rx += (mx - rx) * 0.15
      ry += (my - ry) * 0.15
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      rafId = requestAnimationFrame(tick)
    }
    tick()

    window.addEventListener('mousemove', onMove)

    // Hover state per elementi interattivi
    const hoverTargets = document.querySelectorAll('a, button, [data-hover]')
    const addHover    = () => { dot.classList.add('is-hover'); ring.classList.add('is-hover') }
    const removeHover = () => { dot.classList.remove('is-hover'); ring.classList.remove('is-hover') }

    hoverTargets.forEach((t) => {
      t.addEventListener('mouseenter', addHover)
      t.addEventListener('mouseleave', removeHover)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
      hoverTargets.forEach((t) => {
        t.removeEventListener('mouseenter', addHover)
        t.removeEventListener('mouseleave', removeHover)
      })
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  )
}
