import { useEffect, useRef, useState } from 'react'
import { config } from '../data/portfolioConfig'
import { useLanguage } from '../context/LanguageContext'
import styles from './GitHubActivity.module.css'

const GITHUB_USER = 'JOSS29YTS'
const CACHE_KEY = `gh-telemetry-${GITHUB_USER}-v1`
const CACHE_TTL_MS = 15 * 60 * 1000 // 15 min

const LANG_COLORS = {
  TypeScript: 'var(--project-cyan-accent, #00D4FF)',
  JavaScript: 'var(--project-yellow-accent, #FFEA00)',
  Python: 'var(--project-green-accent, #00FF88)',
  CSS: 'var(--project-magenta-accent, #FF2079)',
  HTML: '#FF7A45',
  Vue: '#41B883',
  Rust: '#DEA584',
}

function formatRelativeTime(isoDate, isEs) {
  const diffMs = Date.now() - new Date(isoDate).getTime()
  const mins = Math.max(1, Math.floor(diffMs / 60000))
  if (mins < 60) return isEs ? `hace ${mins}m` : `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return isEs ? `hace ${hours}h` : `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return isEs ? `hace ${days}d` : `${days}d ago`
  const months = Math.floor(days / 30)
  return isEs ? `hace ${months} mes${months > 1 ? 'es' : ''}` : `${months}mo ago`
}

function computeStreak(contributions) {
  if (!Array.isArray(contributions) || contributions.length === 0) return 0
  let streak = 0
  for (let i = contributions.length - 1; i >= 0; i--) {
    if (contributions[i].count > 0) {
      streak++
    } else if (i === contributions.length - 1) {
      // Allow today to have 0 commits so far without breaking yesterday's streak
      continue
    } else {
      break
    }
  }
  return streak
}

function buildFallbackData() {
  const days = []
  const today = new Date()
  for (let i = 181; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const seed = (i * 17 + 13) % 11
    const level = seed < 5 ? 0 : seed < 7 ? 1 : seed < 9 ? 2 : seed === 9 ? 3 : 4
    days.push({
      date: d.toISOString().slice(0, 10),
      count: level * 2,
      level,
    })
  }
  return {
    live: false,
    publicRepos: 18,
    totalStars: 12,
    totalContributions: 340,
    streak: 5,
    contributions: days,
    languages: [
      { name: 'JavaScript', pct: 36 },
      { name: 'TypeScript', pct: 28 },
      { name: 'Python', pct: 24 },
      { name: 'CSS', pct: 12 },
    ],
    commits: [
      { repo: 'app-gasto', message: 'feat: sync offline-first rates & split payments', date: new Date(Date.now() - 3 * 3600000).toISOString() },
      { repo: 'portfolio-developer', message: 'perf: optimize WebP assets and lazy load 3D', date: new Date(Date.now() - 26 * 3600000).toISOString() },
      { repo: 'eduflow-academic-management', message: 'feat: automated PDF invoicing with Celery', date: new Date(Date.now() - 5 * 86400000).toISOString() },
    ],
  }
}

export default function GitHubActivity() {
  const { language } = useLanguage()
  const isEs = language === 'es'
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || inView) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [inView])

  useEffect(() => {
    if (!inView) return
    let cancelled = false

    async function loadTelemetry() {
      // Check sessionStorage cache
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY)
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw)
          if (Date.now() - cached.timestamp < CACHE_TTL_MS && cached.data) {
            if (!cancelled) {
              setData(cached.data)
              setLoading(false)
            }
            return
          }
        }
      } catch {
        // ignore storage errors
      }

      try {
        const [userRes, reposRes, eventsRes, contribRes] = await Promise.allSettled([
          fetch(`https://api.github.com/users/${GITHUB_USER}`),
          fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`),
          fetch(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=30`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`),
        ])

        const user = userRes.status === 'fulfilled' && userRes.value.ok ? await userRes.value.json() : null
        const repos = reposRes.status === 'fulfilled' && reposRes.value.ok ? await reposRes.value.json() : null
        const events = eventsRes.status === 'fulfilled' && eventsRes.value.ok ? await eventsRes.value.json() : null
        const contribJson = contribRes.status === 'fulfilled' && contribRes.value.ok ? await contribRes.value.json() : null

        if (!user && !repos && !contribJson) {
          throw new Error('GitHub API unavailable')
        }

        const fallback = buildFallbackData()

        // Languages distribution from repos
        let languages = fallback.languages
        let totalStars = fallback.totalStars
        if (Array.isArray(repos) && repos.length > 0) {
          totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0)
          const counts = {}
          repos.forEach((r) => {
            if (r.language) counts[r.language] = (counts[r.language] || 0) + 1
          })
          const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4)
          const sum = entries.reduce((acc, [, c]) => acc + c, 0)
          if (sum > 0) {
            languages = entries.map(([name, c]) => ({
              name,
              pct: Math.round((c / sum) * 100),
            }))
          }
        }

        // Recent commits from PushEvents
        let commits = fallback.commits
        if (Array.isArray(events) && events.length > 0) {
          const pushCommits = []
          for (const ev of events) {
            if (ev.type === 'PushEvent' && ev.payload?.commits?.length) {
              const repoName = ev.repo?.name?.split('/')[1] || ev.repo?.name || 'repo'
              const latest = ev.payload.commits[ev.payload.commits.length - 1]
              pushCommits.push({
                repo: repoName,
                message: (latest.message || '').split('\n')[0],
                date: ev.created_at,
              })
            }
            if (pushCommits.length >= 3) break
          }
          if (pushCommits.length > 0) commits = pushCommits
        }

        // Heatmap contributions (last 182 days = 26 weeks for crisp responsive layout)
        let contributions = fallback.contributions
        let totalContributions = fallback.totalContributions
        if (Array.isArray(contribJson?.contributions) && contribJson.contributions.length > 0) {
          contributions = contribJson.contributions.slice(-182)
          totalContributions =
            contribJson.total?.lastYear ??
            contribJson.contributions.reduce((acc, d) => acc + (d.count || 0), 0)
        }

        const result = {
          live: true,
          publicRepos: user?.public_repos ?? (Array.isArray(repos) ? repos.length : fallback.publicRepos),
          totalStars,
          totalContributions,
          streak: computeStreak(contributions),
          contributions,
          languages,
          commits,
        }

        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data: result }))
        } catch {
          // ignore storage quota errors
        }

        if (!cancelled) {
          setData(result)
          setLoading(false)
        }
      } catch {
        if (!cancelled) {
          setData(buildFallbackData())
          setLoading(false)
        }
      }
    }

    loadTelemetry()
    return () => { cancelled = true }
  }, [inView])

  const telemetry = data || buildFallbackData()

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="github-telemetry-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.label}>
              <span className={`${styles.liveDot} ${telemetry.live ? styles.liveDotOn : ''}`} aria-hidden="true" />
              &gt; GITHUB_TELEMETRY {'//'} {telemetry.live ? 'LIVE' : 'SNAPSHOT'}
            </span>
            <h2 id="github-telemetry-title" className={styles.title}>
              {isEs ? 'Actividad en Tiempo Real' : 'Real-Time Activity'}
            </h2>
          </div>
          <a
            href={config.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.profileLink}
          >
            @{GITHUB_USER} ↗
          </a>
        </div>

        {/* KPI Row */}
        <div className={styles.kpiGrid}>
          <div className={styles.kpiCard}>
            <span className={styles.kpiValue} style={{ color: 'var(--accent)' }}>
              {loading ? '—' : telemetry.totalContributions}
            </span>
            <span className={styles.kpiLabel}>
              {isEs ? 'Contribuciones (último año)' : 'Contributions (last year)'}
            </span>
          </div>
          <div className={styles.kpiCard}>
            <span className={styles.kpiValue} style={{ color: 'var(--accent-2)' }}>
              {loading ? '—' : telemetry.publicRepos}
            </span>
            <span className={styles.kpiLabel}>
              {isEs ? 'Repositorios públicos' : 'Public repositories'}
            </span>
          </div>
          <div className={styles.kpiCard}>
            <span className={styles.kpiValue} style={{ color: 'var(--green)' }}>
              {loading ? '—' : telemetry.totalStars}
            </span>
            <span className={styles.kpiLabel}>
              {isEs ? 'Estrellas en GitHub' : 'GitHub stars'}
            </span>
          </div>
          <div className={styles.kpiCard}>
            <span className={styles.kpiValue} style={{ color: 'var(--accent)' }}>
              {loading ? '—' : `${telemetry.streak} ${isEs ? 'días' : 'days'}`}
            </span>
            <span className={styles.kpiLabel}>
              {isEs ? 'Racha activa actual' : 'Current active streak'}
            </span>
          </div>
        </div>

        {/* Contribution Heatmap */}
        <div className={styles.heatmapCard}>
          <div className={styles.cardHeader}>
            <span className={styles.cardTitle}>
              {isEs ? 'Mapa de contribuciones (últimos 6 meses)' : 'Contribution heatmap (last 6 months)'}
            </span>
            <div className={styles.legend} aria-hidden="true">
              <span>{isEs ? 'Menos' : 'Less'}</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span key={lvl} className={`${styles.cell} ${styles[`lvl${lvl}`]}`} />
              ))}
              <span>{isEs ? 'Más' : 'More'}</span>
            </div>
          </div>
          <div className={styles.heatmapScroll}>
            <div className={styles.heatmapGrid} role="img" aria-label={isEs ? 'Gráfico de contribuciones de GitHub' : 'GitHub contributions heatmap'}>
              {telemetry.contributions.map((day) => (
                <span
                  key={day.date}
                  className={`${styles.cell} ${styles[`lvl${Math.min(4, Math.max(0, day.level || 0))}`]}`}
                  title={`${day.date}: ${day.count} ${isEs ? 'contribuciones' : 'contributions'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 2-column row: Languages + Latest commits */}
        <div className={styles.bottomGrid}>
          <div className={styles.subCard}>
            <div className={styles.cardTitle}>
              {isEs ? 'Lenguajes más usados' : 'Top languages'}
            </div>
            <div className={styles.langBar} aria-hidden="true">
              {telemetry.languages.map((lang) => (
                <span
                  key={lang.name}
                  className={styles.langSegment}
                  style={{
                    width: `${lang.pct}%`,
                    background: LANG_COLORS[lang.name] || 'var(--accent)',
                  }}
                />
              ))}
            </div>
            <div className={styles.langList}>
              {telemetry.languages.map((lang) => (
                <div key={lang.name} className={styles.langItem}>
                  <span
                    className={styles.langDot}
                    style={{ background: LANG_COLORS[lang.name] || 'var(--accent)' }}
                  />
                  <span className={styles.langName}>{lang.name}</span>
                  <span className={styles.langPct}>{lang.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.subCard}>
            <div className={styles.cardTitle}>
              {isEs ? 'Últimos commits' : 'Latest commits'}
            </div>
            <ul className={styles.commitList}>
              {telemetry.commits.map((c, idx) => (
                <li key={`${c.repo}-${idx}`} className={styles.commitItem}>
                  <div className={styles.commitTop}>
                    <span className={styles.commitRepo}>{c.repo}</span>
                    <span className={styles.commitTime}>{formatRelativeTime(c.date, isEs)}</span>
                  </div>
                  <p className={styles.commitMsg}>{c.message}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
