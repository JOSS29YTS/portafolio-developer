import { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../data/projects'
import { config } from '../data/portfolioConfig'
import { parseFrontmatter } from '../utils/parseFrontmatter'
import { useLanguage } from '../context/LanguageContext'
import useTheme from '../hooks/useTheme'
import useReducedMotion from '../hooks/useReducedMotion'
import styles from './CommandPalette.module.css'

const rawPosts = import.meta.glob('/content/blog/*.md', { eager: true, query: '?raw', import: 'default' })

const allBlogPosts = Object.entries(rawPosts).map(([path, raw]) => {
  const { frontmatter } = parseFrontmatter(raw)
  const slug = path.split('/').pop().replace('.md', '')
  return { ...frontmatter, slug }
})

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const inputRef = useRef(null)
  const listRef = useRef(null)
  const navigate = useNavigate()
  const { language, toggleLanguage } = useLanguage()
  const { isDark, toggle: toggleTheme } = useTheme()
  const reducedMotion = useReducedMotion()

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setSelectedIndex(0)
  }, [])

  // Global shortcut Ctrl+K / Cmd+K and custom event from Navbar
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((prev) => {
          if (prev) {
            setQuery('')
            setSelectedIndex(0)
          }
          return !prev
        })
      } else if (e.key === 'Escape' && open) {
        e.preventDefault()
        close()
      }
    }
    const onCustomOpen = () => setOpen(true)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('open-command-palette', onCustomOpen)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('open-command-palette', onCustomOpen)
    }
  }, [open, close])

  // Focus input on open
  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => inputRef.current?.focus())
      return () => cancelAnimationFrame(id)
    }
  }, [open])

  const isEs = language === 'es'

  const items = useMemo(() => {
    const projectItems = projects.map((p) => ({
      id: `project-${p.slug}`,
      group: isEs ? 'PROYECTOS' : 'PROJECTS',
      label: p.title,
      hint: p.tags.slice(0, 3).join(' · '),
      keywords: `${p.title} ${p.tags.join(' ')} ${p.slug}`,
      icon: 'code',
      action: () => {
        navigate(`/proyecto/${p.slug}`)
        close()
      },
    }))

    const blogItems = allBlogPosts
      .filter((post) => (isEs ? !post.slug.endsWith('_en') : post.slug.endsWith('_en')))
      .map((post) => ({
        id: `blog-${post.slug}`,
        group: isEs ? 'BLOG TÉCNICO' : 'TECH BLOG',
        label: post.title,
        hint: post.date || '',
        keywords: `${post.title} ${(post.tags || []).join(' ')} blog`,
        icon: 'article',
        action: () => {
          navigate(`/blog/${post.slug}`)
          close()
        },
      }))

    const activeCvUrl = isEs ? '/CV_Alejandro_Villa.pdf' : '/CV_Alejandro_Villa_EN.pdf'

    const actionItems = [
      {
        id: 'action-theme',
        group: isEs ? 'ACCIONES RÁPIDAS' : 'QUICK ACTIONS',
        label: isDark
          ? (isEs ? 'Cambiar a Modo Solarpunk (Claro)' : 'Switch to Solarpunk Mode (Light)')
          : (isEs ? 'Cambiar a Modo Cyberpunk (Oscuro)' : 'Switch to Cyberpunk Mode (Dark)'),
        hint: isDark ? 'Solarpunk' : 'Cyberpunk',
        keywords: 'tema theme dark light claro oscuro cyberpunk solarpunk',
        icon: 'theme',
        action: () => {
          toggleTheme()
          close()
        },
      },
      {
        id: 'action-lang',
        group: isEs ? 'ACCIONES RÁPIDAS' : 'QUICK ACTIONS',
        label: isEs ? 'Cambiar idioma a English (EN)' : 'Switch language to Español (ES)',
        hint: isEs ? 'EN' : 'ES',
        keywords: 'idioma language english spanish español ingles',
        icon: 'lang',
        action: () => {
          toggleLanguage()
          close()
        },
      },
      {
        id: 'action-email',
        group: isEs ? 'ACCIONES RÁPIDAS' : 'QUICK ACTIONS',
        label: copiedEmail
          ? (isEs ? '¡Correo copiado al portapapeles!' : 'Email copied to clipboard!')
          : (isEs ? 'Copiar correo electrónico' : 'Copy email address'),
        hint: config.email,
        keywords: 'email correo contacto copy copiar mail',
        icon: 'copy',
        action: async () => {
          try {
            await navigator.clipboard.writeText(config.email)
            setCopiedEmail(true)
            setTimeout(() => {
              setCopiedEmail(false)
              close()
            }, 900)
          } catch {
            window.location.href = `mailto:${config.email}`
            close()
          }
        },
      },
      {
        id: 'action-cv',
        group: isEs ? 'ACCIONES RÁPIDAS' : 'QUICK ACTIONS',
        label: isEs ? 'Descargar CV (PDF)' : 'Download Resume (PDF)',
        hint: isEs ? 'ES · PDF' : 'EN · PDF',
        keywords: 'cv resume hoja de vida curriculum pdf descargar',
        icon: 'cv',
        action: () => {
          window.open(activeCvUrl, '_blank', 'noopener,noreferrer')
          close()
        },
      },
      {
        id: 'action-dashboard',
        group: isEs ? 'NAVEGACIÓN' : 'NAVIGATION',
        label: isEs ? 'Abrir Dashboard Sandbox interactivo' : 'Open interactive Dashboard Sandbox',
        hint: '/dashboard',
        keywords: 'dashboard sandbox acentos colores accent',
        icon: 'nav',
        action: () => {
          navigate('/dashboard')
          close()
        },
      },
      {
        id: 'action-github',
        group: isEs ? 'NAVEGACIÓN' : 'NAVIGATION',
        label: 'GitHub (@JOSS29YTS)',
        hint: 'github.com',
        keywords: 'github codigo repositorios source',
        icon: 'external',
        action: () => {
          window.open(config.github, '_blank', 'noopener,noreferrer')
          close()
        },
      },
      {
        id: 'action-linkedin',
        group: isEs ? 'NAVEGACIÓN' : 'NAVIGATION',
        label: 'LinkedIn',
        hint: 'linkedin.com',
        keywords: 'linkedin perfil red social trabajo',
        icon: 'external',
        action: () => {
          window.open(config.linkedin, '_blank', 'noopener,noreferrer')
          close()
        },
      },
    ]

    return [...projectItems, ...actionItems, ...blogItems]
  }, [isEs, isDark, copiedEmail, navigate, toggleTheme, toggleLanguage, close])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    )
  }, [items, query])

  const activeIdx = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0

  const handleInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault()
      filtered[activeIdx].action()
    }
  }

  // Keep active row visible when navigating with keyboard
  useEffect(() => {
    if (!open || !listRef.current) return
    const activeEl = listRef.current.querySelector('[data-active="true"]')
    if (activeEl) activeEl.scrollIntoView({ block: 'nearest' })
  }, [activeIdx, open])

  // Group filtered items preserving order
  const grouped = useMemo(() => {
    const map = new Map()
    filtered.forEach((item, flatIndex) => {
      if (!map.has(item.group)) map.set(item.group, [])
      map.get(item.group).push({ ...item, flatIndex })
    })
    return Array.from(map.entries())
  }, [filtered])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={isEs ? 'Paleta de comandos' : 'Command palette'}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={close}
        >
          <motion.div
            className={styles.modal}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: -10, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97, y: -6, filter: 'blur(6px)', transition: { duration: 0.12, ease: 'easeIn' } }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search bar */}
            <div className={styles.inputRow}>
              <span className={styles.prompt} aria-hidden="true">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSelectedIndex(0)
                }}
                onKeyDown={handleInputKeyDown}
                placeholder={isEs ? 'Buscar proyecto, artículo o comando...' : 'Search project, article or command...'}
                className={styles.input}
                aria-label={isEs ? 'Buscar comando' : 'Search command'}
              />
              <button type="button" className={styles.escBadge} onClick={close} aria-label="Cerrar">
                ESC
              </button>
            </div>

            {/* Results */}
            <div ref={listRef} className={styles.list} role="listbox">
              {grouped.length === 0 ? (
                <div className={styles.empty}>
                  {isEs ? 'Sin resultados para' : 'No results for'} &ldquo;{query}&rdquo;
                </div>
              ) : (
                grouped.map(([groupName, groupItems]) => (
                  <div key={groupName} className={styles.group}>
                    <div className={styles.groupLabel}>{groupName}</div>
                    {groupItems.map((item) => {
                      const isActive = item.flatIndex === activeIdx
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          data-active={isActive ? 'true' : 'false'}
                          className={`${styles.item} ${isActive ? styles.itemActive : ''}`}
                          onMouseEnter={() => setSelectedIndex(item.flatIndex)}
                          onClick={item.action}
                        >
                          <span className={styles.itemLeft}>
                            <span className={styles.itemDot} aria-hidden="true" />
                            <span className={styles.itemLabel}>{item.label}</span>
                          </span>
                          <span className={styles.itemRight}>
                            {item.hint && <span className={styles.itemHint}>{item.hint}</span>}
                            {isActive && <span className={styles.enterKey}>↵</span>}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div className={styles.footer}>
              <span><kbd>↑↓</kbd> {isEs ? 'Navegar' : 'Navigate'}</span>
              <span><kbd>↵</kbd> {isEs ? 'Abrir' : 'Open'}</span>
              <span><kbd>ESC</kbd> {isEs ? 'Cerrar' : 'Close'}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
