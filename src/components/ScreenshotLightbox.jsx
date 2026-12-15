import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import useReducedMotion from '../hooks/useReducedMotion'
import styles from './ScreenshotLightbox.module.css'

const MIN_ZOOM = 1
const MAX_ZOOM = 2.5
const ZOOM_STEP = 0.25

export default function ScreenshotLightbox({ images, initialIndex = 0, projectTitle, accentColor, onClose }) {
  const [index, setIndex] = useState(initialIndex)
  const [zoom, setZoom] = useState(1)
  const { language } = useLanguage()
  const reducedMotion = useReducedMotion()
  const isEs = language === 'es'

  const total = images.length

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total)
    setZoom(1)
  }, [total])

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % total)
    setZoom(1)
  }, [total])

  const zoomIn = useCallback(() => {
    setZoom((z) => Math.min(MAX_ZOOM, +(z + ZOOM_STEP).toFixed(2)))
  }, [])

  const zoomOut = useCallback(() => {
    setZoom((z) => Math.max(MIN_ZOOM, +(z - ZOOM_STEP).toFixed(2)))
  }, [])

  const resetZoom = useCallback(() => setZoom(1), [])

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault()
        zoomIn()
      } else if (e.key === '-') {
        e.preventDefault()
        zoomOut()
      } else if (e.key === '0') {
        e.preventDefault()
        resetZoom()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose, goPrev, goNext, zoomIn, zoomOut, resetZoom])

  const currentSrc = images[index]
  const formattedIndex = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

  return (
    <motion.div
      className={styles.overlay}
      style={accentColor ? { '--lb-accent': accentColor } : undefined}
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} — ${isEs ? 'Visor de capturas' : 'Screenshot viewer'}`}
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
    >
      {/* Top HUD */}
      <div className={styles.hud} onClick={(e) => e.stopPropagation()}>
        <div className={styles.hudTitle}>
          <span className={styles.projectName}>{projectTitle}</span>
          <span className={styles.divider}>{'//'}</span>
          <span className={styles.counter}>{formattedIndex}</span>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={zoomOut}
            disabled={zoom <= MIN_ZOOM}
            aria-label={isEs ? 'Alejar' : 'Zoom out'}
            title="-"
          >
            −
          </button>
          <button
            type="button"
            className={styles.zoomLabel}
            onClick={resetZoom}
            title={isEs ? 'Restablecer zoom (0)' : 'Reset zoom (0)'}
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={zoomIn}
            disabled={zoom >= MAX_ZOOM}
            aria-label={isEs ? 'Acercar' : 'Zoom in'}
            title="+"
          >
            +
          </button>
          <button
            type="button"
            className={`${styles.ctrlBtn} ${styles.closeBtn}`}
            onClick={onClose}
            aria-label={isEs ? 'Cerrar visor' : 'Close viewer'}
            title="ESC"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Main viewport */}
      <div className={styles.stage} onClick={(e) => e.stopPropagation()}>
        {total > 1 && (
          <button
            type="button"
            className={`${styles.navBtn} ${styles.navPrev}`}
            onClick={goPrev}
            aria-label={isEs ? 'Captura anterior' : 'Previous screenshot'}
          >
            ‹
          </button>
        )}

        <div className={styles.imgViewport} onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 1.75))}>
          <AnimatePresence mode="wait">
            <motion.img
              key={currentSrc}
              src={currentSrc}
              alt={`${projectTitle} screenshot ${index + 1}`}
              className={styles.img}
              style={{ transform: `scale(${zoom})`, cursor: zoom > 1 ? 'zoom-out' : 'zoom-in' }}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: zoom }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.16 }}
              onClick={() => setZoom((z) => (z > 1 ? 1 : 1.5))}
            />
          </AnimatePresence>
        </div>

        {total > 1 && (
          <button
            type="button"
            className={`${styles.navBtn} ${styles.navNext}`}
            onClick={goNext}
            aria-label={isEs ? 'Captura siguiente' : 'Next screenshot'}
          >
            ›
          </button>
        )}
      </div>

      {/* Filmstrip + hints */}
      <div className={styles.bottomBar} onClick={(e) => e.stopPropagation()}>
        {total > 1 && (
          <div className={styles.filmstrip}>
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                className={`${styles.thumbBtn} ${i === index ? styles.thumbActive : ''}`}
                onClick={() => {
                  setIndex(i)
                  setZoom(1)
                }}
                aria-label={`${isEs ? 'Ver captura' : 'View screenshot'} ${i + 1}`}
                aria-current={i === index ? 'true' : undefined}
              >
                <img src={src} alt="" className={styles.thumbImg} loading="lazy" />
              </button>
            ))}
          </div>
        )}
        <div className={styles.hints}>
          <span>← → {isEs ? 'Navegar' : 'Navigate'}</span>
          <span>·</span>
          <span>+/− Zoom</span>
          <span>·</span>
          <span>ESC {isEs ? 'Cerrar' : 'Close'}</span>
        </div>
      </div>
    </motion.div>
  )
}
