import { Suspense, useRef, useCallback, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, useGLTF, Center, Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { useLanguage } from '../context/LanguageContext'
import useReducedMotion from '../hooks/useReducedMotion'
import ErrorBoundary from './ErrorBoundary'
import styles from './Lobo3D.module.css'

/* ─── Constants ────────────────────────────────────────────────── */
const AUTO_ROTATE_SPEED = 0.006   // speed of slow Y-axis rotation
const SNAP_SPEED        = 0.08    // speed to lerp back to starting rotation on release
const SNAP_THRESHOLD    = 0.001   // snap tolerance

/* ─── Real 3D Wolf Model Component ────────────────────────────── */
function WolfModel({ isInteracting, reducedMotion, isVisible }) {
  // Load the GLTF/GLB model from public folder
  const { scene } = useGLTF('/lobo.glb')
  const groupRef = useRef()
  const snapping = useRef(false)

  // Configure shadows & metallic PBR finish once when scene loads
  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
        if (child.material) {
          // Equilibrio perfecto: metalness medio para brillo de cromo sin tragarse toda la luz, roughness pulido
          child.material.roughness = 0.28
          child.material.metalness = 0.45
        }
      }
    })
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [scene])

  // Auto-rotation and interactive snap-back logic
  useFrame(() => {
    const group = groupRef.current
    if (!group || !isVisible) return

    if (isInteracting.current) {
      // User is actively dragging, reset snapping to restart on release
      snapping.current = true
      return
    }

    if (snapping.current) {
      // Return smoothly to base rotation using spherical lerp
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0, SNAP_SPEED)
      group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, 0, SNAP_SPEED)
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, 0, SNAP_SPEED)

      const isSnapped =
        Math.abs(group.rotation.x) < SNAP_THRESHOLD &&
        Math.abs(group.rotation.y) < SNAP_THRESHOLD &&
        Math.abs(group.rotation.z) < SNAP_THRESHOLD

      if (isSnapped) {
        group.rotation.set(0, 0, 0)
        snapping.current = false
      }
      return
    }

    // Default slow idle auto-rotation (paused when prefers-reduced-motion is enabled)
    if (!reducedMotion) {
      group.rotation.y += AUTO_ROTATE_SPEED
    }
  })

  return (
    <group
      ref={groupRef}
      onPointerOver={() => { document.body.style.cursor = 'grab' }}
      onPointerOut={()  => { document.body.style.cursor = 'auto' }}
      onPointerDown={()  => { document.body.style.cursor = 'grabbing' }}
      onPointerUp={()   => { document.body.style.cursor = 'grab' }}
    >
      <Center>
        <primitive object={scene} scale={1.8} />
      </Center>
    </group>
  )
}

/* ─── Cyberpunk Neon Lighting Setup ───────────────────────────── */
function Scene({ reducedMotion, isVisible, isLowEnd }) {
  const isInteracting  = useRef(false)
  const controlsRef    = useRef()

  const onStart = useCallback(() => { isInteracting.current = true  }, [])
  const onEnd   = useCallback(() => { isInteracting.current = false }, [])

  return (
    <>
      {/* Studio environment map for crisp metallic reflections without washing out neon lights */}
      {!isLowEnd && <Environment preset="studio" environmentIntensity={0.42} />}

      {/* Balanced ambient light for depth contrast without total darkness */}
      <ambientLight intensity={0.45} color="#FFFFFF" />

      {/* Cyberpunk neon color palette lights - angled frontally to paint the metallic mesh */}
      {/* Cyan light from front-left */}
      <directionalLight 
        position={[-2.5, 2, 3.5]} 
        intensity={4.0} 
        color="#00D4FF" 
      />
      {/* Magenta light from front-right */}
      <directionalLight 
        position={[2.5, 2, 3.5]} 
        intensity={4.0} 
        color="#FF2079" 
      />
      {/* Pure white key light directly from front-center to ensure clarity */}
      <directionalLight 
        position={[0, 0, 4]} 
        intensity={1.6} 
        color="#FFFFFF" 
      />
      {/* Rim light from top-back to make edges pop */}
      <pointLight 
        position={[0, 4, -2]} 
        intensity={1.8} 
        color="#FFFFFF" 
      />

      <Suspense fallback={null}>
        <WolfModel isInteracting={isInteracting} reducedMotion={reducedMotion} isVisible={isVisible} />
      </Suspense>

      {!isLowEnd && (
        <ContactShadows
          position={[0, -1.22, 0]}
          opacity={0.4}
          scale={4.5}
          blur={2.4}
          far={2.8}
          frames={1}
        />
      )}

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableRotate={true}
        enableZoom={false}
        enableDamping={true}
        dampingFactor={0.08}
        rotateSpeed={0.8}
        onStart={onStart}
        onEnd={onEnd}
      />
    </>
  )
}

/* ─── Graceful Fallback Component ──────────────────────────────── */
function WebGLFallback({ language }) {
  return (
    <div className={styles.fallback}>
      <img src="/avatar.webp" alt="Avatar 3D fallback" className={styles.fallbackImg} loading="lazy" />
      <span className={styles.fallbackText}>
        {language === 'es' ? 'Vista previa estática (WebGL pausado)' : 'Static preview (WebGL paused)'}
      </span>
    </div>
  )
}

/* ─── Public Component ──────────────────────────────────────────── */
export default function Lobo3D() {
  const { language, t } = useLanguage()
  const reducedMotion = useReducedMotion()
  const wrapperRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)
  const [contextLost, setContextLost] = useState(false)

  const isLowEnd =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4

  // Pause WebGL render loop automatically when scrolled out of viewport
  useEffect(() => {
    const el = wrapperRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: '120px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleCreated = useCallback(({ gl }) => {
    const canvas = gl.domElement
    const onLost = (e) => {
      e.preventDefault()
      setContextLost(true)
    }
    const onRestored = () => setContextLost(false)
    canvas.addEventListener('webglcontextlost', onLost, false)
    canvas.addEventListener('webglcontextrestored', onRestored, false)
  }, [])

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <div className={styles.badge}>
        <span className={styles.badgeDot} />
        {t('avatar3d.dragToRotate')}
      </div>
      <ErrorBoundary fallback={<WebGLFallback language={language} />}>
        {contextLost ? (
          <WebGLFallback language={language} />
        ) : (
          <Canvas
            camera={{ position: [0, 0, 3.8], fov: 45 }}
            dpr={isLowEnd ? [1, 1.5] : [1, 2]}
            frameloop={isVisible ? 'always' : 'demand'}
            style={{ width: '100%', height: '100%', display: 'block' }}
            gl={{ alpha: true, antialias: !isLowEnd, powerPreference: 'high-performance' }}
            onCreated={handleCreated}
          >
            <Scene reducedMotion={reducedMotion} isVisible={isVisible} isLowEnd={isLowEnd} />
          </Canvas>
        )}
      </ErrorBoundary>
      <div className={styles.baseGlow} />
    </div>
  )
}

