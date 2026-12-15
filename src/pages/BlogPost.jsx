import { useEffect, useMemo, useState, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { config } from '../data/portfolioConfig'
import { parseFrontmatter } from '../utils/parseFrontmatter'
import { useLanguage } from '../context/LanguageContext'
import useReducedMotion from '../hooks/useReducedMotion'
import styles from './BlogPost.module.css'

const rawPosts = import.meta.glob('/content/blog/*.md', { eager: true, query: '?raw', import: 'default' })

const blogPosts = Object.entries(rawPosts).map(([path, raw]) => {
  const { frontmatter, content } = parseFrontmatter(raw)
  const slug = path.split('/').pop().replace('.md', '')
  return { ...frontmatter, slug, content }
})

function slugifyHeading(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function extractText(node) {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(extractText).join('')
  if (node && typeof node === 'object' && node.props?.children) {
    return extractText(node.props.children)
  }
  return ''
}

function TerminalCodeBlock({ children, isEs }) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const codeChild = Array.isArray(children) ? children[0] : children
  const className = codeChild?.props?.className || ''
  const langMatch = className.match(/language-([\w-]+)/)
  const langLabel = langMatch ? langMatch[1] : 'code'
  const rawCode = extractText(codeChild?.props?.children ?? children).replace(/\n$/, '')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode)
      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <div className={styles.codeCard}>
      <div className={styles.codeHeader}>
        <div className={styles.codeDots} aria-hidden="true">
          <span className={styles.dotRed} />
          <span className={styles.dotYellow} />
          <span className={styles.dotGreen} />
        </div>
        <span className={styles.codeLang}>{langLabel}</span>
        <button
          type="button"
          className={`${styles.copyCodeBtn} ${copied ? styles.copyCodeDone : ''}`}
          onClick={handleCopy}
          aria-label={copied ? (isEs ? 'Código copiado' : 'Code copied') : (isEs ? 'Copiar código' : 'Copy code')}
        >
          {copied ? (isEs ? '✓ Copiado' : '✓ Copied') : (isEs ? 'Copiar' : 'Copy')}
        </button>
      </div>
      <pre className={styles.codePre}>{children}</pre>
    </div>
  )
}

export default function BlogPost() {
  const { slug } = useParams()
  const { language, t } = useLanguage()
  const navigate = useNavigate()
  const reducedMotion = useReducedMotion()
  const [readProgress, setReadProgress] = useState(0)
  const [activeHeading, setActiveHeading] = useState('')
  const isEs = language === 'es'

  useEffect(() => {
    if (!slug) return

    if (language === 'en' && !slug.endsWith('_en')) {
      const targetSlug = `${slug}_en`
      if (blogPosts.some(p => p.slug === targetSlug)) {
        navigate(`/blog/${targetSlug}`, { replace: true })
      }
    } else if (language === 'es' && slug.endsWith('_en')) {
      const targetSlug = slug.replace(/_en$/, '')
      if (blogPosts.some(p => p.slug === targetSlug)) {
        navigate(`/blog/${targetSlug}`, { replace: true })
      }
    }
  }, [language, slug, navigate])

  const post = blogPosts.find(p => p.slug === slug)

  // Reading time & Table of Contents headings
  const { readingMinutes, headings } = useMemo(() => {
    if (!post?.content) return { readingMinutes: 1, headings: [] }
    const words = post.content.trim().split(/\s+/).filter(Boolean).length
    const minutes = Math.max(1, Math.ceil(words / 200))

    const found = []
    const lines = post.content.split('\n')
    let inFence = false
    for (const line of lines) {
      if (line.trim().startsWith('```')) {
        inFence = !inFence
        continue
      }
      if (inFence) continue
      const match = line.match(/^(#{2,3})\s+(.+)$/)
      if (match) {
        const level = match[1].length
        const text = match[2].replace(/[`*_~]/g, '').trim()
        found.push({ id: slugifyHeading(text), text, level })
      }
    }
    return { readingMinutes: minutes, headings: found }
  }, [post])

  // Scroll reading progress bar
  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setReadProgress(0)
        return
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
      setReadProgress(pct)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [slug])

  // TOC active heading scroll-spy
  useEffect(() => {
    if (headings.length === 0) return
    const elements = headings.map((h) => document.getElementById(h.id)).filter(Boolean)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          setActiveHeading(visible[0].target.id)
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0.1 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [headings])

  const markdownComponents = useMemo(() => ({
    h2: ({ children, ...props }) => {
      const id = slugifyHeading(extractText(children))
      return <h2 id={id} {...props}>{children}</h2>
    },
    h3: ({ children, ...props }) => {
      const id = slugifyHeading(extractText(children))
      return <h3 id={id} {...props}>{children}</h3>
    },
    pre: ({ children }) => <TerminalCodeBlock isEs={isEs}>{children}</TerminalCodeBlock>,
  }), [isEs])

  if (!post) {
    return (
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.notFound}>
            <h1>{t('blog.notFoundTitle')}</h1>
            <p>{t('blog.notFoundDesc')}</p>
            <Link to="/blog" className={styles.backLink}>{t('blog.backBtn')}</Link>
          </div>
        </div>
      </section>
    )
  }

  const SectionTag = reducedMotion ? 'section' : motion.section
  const sectionProps = reducedMotion ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4 } }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.excerpt,
    'datePublished': post.date,
    'author': {
      '@type': 'Person',
      'name': `${config.name} Villa`,
      'url': config.domain
    },
    'mainEntityOfPage': `${config.domain}/blog/${post.slug}`,
    'image': `${config.domain}/og-image.jpg`
  }

  return (
    <>
      <Helmet>
        <title>{post.title} — {config.name}</title>
        <meta name="description" content={post.excerpt} />
        <link rel="canonical" href={`${config.domain}/blog/${post.slug}`} />
        <meta property="og:title" content={`${post.title} — ${config.name}`} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`${config.domain}/blog/${post.slug}`} />
        <meta property="og:image" content={`${config.domain}/og-image.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${post.title} — ${config.name}`} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={`${config.domain}/og-image.jpg`} />
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
      </Helmet>

      {/* Reading progress bar */}
      <div className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressFill} style={{ width: `${readProgress}%` }} />
      </div>

      <SectionTag className={styles.section} {...sectionProps}>
        <div className={headings.length > 0 ? styles.layout : styles.container}>
          <div className={styles.mainCol}>
            <Link to="/blog" className={styles.backLink}>{t('blog.backBtn')}</Link>

            <header className={styles.header}>
              <div className={styles.meta}>
                <span className={styles.date}>{post.date}</span>
                <span className={styles.metaDot} aria-hidden="true">·</span>
                <span className={styles.readTime}>
                  {readingMinutes} {isEs ? 'min de lectura' : 'min read'}
                </span>
                <div className={styles.tags}>
                  {(Array.isArray(post.tags) ? post.tags : []).map(tag => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <h1 className={styles.title}>{post.title}</h1>
            </header>

            <div className={styles.content}>
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {post.content}
              </ReactMarkdown>
            </div>
          </div>

          {headings.length > 0 && (
            <aside className={styles.tocSidebar} aria-label={isEs ? 'Tabla de contenidos' : 'Table of contents'}>
              <div className={styles.tocSticky}>
                <div className={styles.tocTitle}>
                  {isEs ? 'EN ESTE ARTÍCULO' : 'ON THIS PAGE'}
                </div>
                <nav className={styles.tocList}>
                  {headings.map((h) => {
                    const isActive = (activeHeading || headings[0]?.id) === h.id
                    return (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className={`${styles.tocLink} ${h.level === 3 ? styles.tocSub : ''} ${isActive ? styles.tocActive : ''}`}
                      >
                        {h.text}
                      </a>
                    )
                  })}
                </nav>
              </div>
            </aside>
          )}
        </div>
      </SectionTag>
    </>
  )
}
