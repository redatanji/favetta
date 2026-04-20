import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, ContactShadows } from '@react-three/drei'
import { useLocation } from 'react-router-dom'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ═══════════════════════════════════════════════════════════
   CRYSTAL SHAPE — Icosaedro con rifrazione
   Oggetto astratto premium posizionato sulla destra del viewport
   per non competere col blocco testo hero sulla sinistra.
   Dimensione ridotta rispetto alla v1 per evitare di saturare.
   ═══════════════════════════════════════════════════════════ */
function CrystalShape() {
  const outerRef = useRef()
  const innerRef = useRef()

  useFrame((state, dt) => {
    if (outerRef.current) {
      outerRef.current.rotation.x += dt * 0.1
      outerRef.current.rotation.y += dt * 0.15
    }
    if (innerRef.current) {
      innerRef.current.rotation.x -= dt * 0.2
      innerRef.current.rotation.y -= dt * 0.25
    }
  })

  return (
    <group position={[0, 0, 0]}>
      {/* Shell esterno: ridotto da 1.1 a 0.85 */}
      <mesh ref={outerRef} castShadow>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshPhysicalMaterial
          color="#6BAAED"
          metalness={0.1}
          roughness={0.05}
          transmission={0.9}
          thickness={0.8}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.5}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Nucleo: ridotto proporzionalmente */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshPhysicalMaterial
          color="#4A90E2"
          metalness={0.95}
          roughness={0.2}
          emissive="#1B3A7A"
          emissiveIntensity={0.3}
        />
      </mesh>

      <pointLight position={[0, 0, 0]} intensity={1.5} color="#6BAAED" distance={2.5} />
    </group>
  )
}

/* ═══════════════════════════════════════════════════════════
   CAMERA RIG HOME
   Oggetto spostato costantemente sul lato destro del viewport
   inquadrandolo da angolazioni differenti.
   Il blocco testo sta a sinistra, libero.
   ═══════════════════════════════════════════════════════════ */
function CameraRigHome() {
  const { camera } = useThree()
  // Posizione iniziale decentrata a sinistra: camera guarda un punto
  // a destra dell'asse centrale, quindi il cristallo appare nel lato dx
  const cam = useRef({ px: -1.8, py: 0, pz: 3.5, tx: 0, ty: 0, tz: 0 })

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      camera.position.set(-1.8, 0, 3.5)
      camera.lookAt(0, 0, 0)
      return
    }

    const c = cam.current
    camera.position.set(c.px, c.py, c.pz)
    camera.lookAt(c.tx, c.ty, c.tz)

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 2,
      },
    })

    // Keyframe: la camera si muove ma l'oggetto resta SEMPRE
    // nel lato destro del viewport, variando angolazione
    tl.to(c, { px: -1.8, py: 0,    pz: 3.5, tx: 0, ty: 0,    tz: 0, duration: 1 }, 0) // Hero: cristallo destra
    tl.to(c, { px: 1.5,  py: 0.3,  pz: 2.8, tx: 0, ty: 0,    tz: 0, duration: 1 }, 1) // Problema: vista laterale dx
    tl.to(c, { px: -2,   py: -0.3, pz: 2.5, tx: 0, ty: 0,    tz: 0, duration: 1 }, 2) // Metodo: close-up
    tl.to(c, { px: -1,   py: 2,    pz: 4,   tx: 0, ty: 0,    tz: 0, duration: 1 }, 3) // Casi: vista alta
    tl.to(c, { px: -1.5, py: -1.5, pz: 3,   tx: 0, ty: 0,    tz: 0, duration: 1 }, 4) // Sede: vista bassa
    tl.to(c, { px: -1.8, py: 0,    pz: 3.2, tx: 0, ty: 0,    tz: 0, duration: 1 }, 5) // CTA: ritorno standard

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [camera])

  useFrame(() => {
    const { px, py, pz, tx, ty, tz } = cam.current
    camera.position.x += (px - camera.position.x) * 0.04
    camera.position.y += (py - camera.position.y) * 0.04
    camera.position.z += (pz - camera.position.z) * 0.04
    camera.lookAt(tx, ty, tz)
  })

  return null
}

/* ═══════════════════════════════════════════════════════════
   PARTICLES
   ═══════════════════════════════════════════════════════════ */
function Particles({ count = 80, spread = 12 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * spread
      arr[i * 3 + 1] = (Math.random() - 0.5) * (spread / 2)
      arr[i * 3 + 2] = (Math.random() - 0.5) * spread
    }
    return arr
  }, [count, spread])

  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.008
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#4A90E2"
        transparent
        opacity={0.45}
        sizeAttenuation
      />
    </points>
  )
}

/* ═══════════════════════════════════════════════════════════
   SCENE CONTENT
   ═══════════════════════════════════════════════════════════ */
function SceneContent({ pathname }) {
  const isHome = pathname === '/'

  return (
    <>
      {isHome && <CameraRigHome />}

      <ambientLight intensity={0.4} color="#E8EEF6" />
      <spotLight
        position={[3, 5, 4]}
        intensity={1.8}
        angle={0.5}
        penumbra={1}
        color="#FBFAF6"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[3, 1, 2]}   intensity={1.2} color="#4A90E2" distance={10} />
      <pointLight position={[-3, 0, 1]}  intensity={0.8} color="#6BAAED" distance={8} />
      <pointLight position={[0, -2, 2]}  intensity={0.6} color="#2E5BB5" distance={6} />
      <directionalLight position={[6, 4, 6]} intensity={0.4} color="#B0C4DE" />

      {isHome && (
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
          <CrystalShape />
        </Float>
      )}

      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.3}
        scale={5}
        blur={3}
        far={2}
        color="#0D2556"
      />

      <Particles />
    </>
  )
}

export default function Scene3D() {
  const location = useLocation()

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ fov: 45, near: 0.01, far: 500, position: [-1.8, 0, 3.5] }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
        alpha: true,
      }}
    >
      <SceneContent pathname={location.pathname} />
    </Canvas>
  )
}
