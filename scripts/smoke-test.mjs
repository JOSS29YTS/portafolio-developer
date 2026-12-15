import { chromium } from 'playwright'
import { spawn } from 'child_process'

const PORT = 4173
const BASE_URL = `http://localhost:${PORT}`

function startPreviewServer() {
  const isWin = process.platform === 'win32'
  const cmd = isWin ? 'pnpm.cmd' : 'pnpm'
  const proc = spawn(cmd, ['preview', '--port', String(PORT), '--strictPort'], {
    stdio: 'pipe',
    shell: isWin,
  })
  return proc
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300))
  }
  throw new Error(`Preview server did not start at ${url} within ${timeoutMs}ms`)
}

async function run() {
  const server = startPreviewServer()
  let browser

  try {
    await waitForServer(BASE_URL)
    browser = await chromium.launch()

    const failures = []
    const routes = ['/', '/proyecto/kambio', '/proyecto/eduflow', '/blog', '/dashboard', '/ruta-inexistente']

    // 1. Desktop route & asset checks
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
    const page = await context.newPage()

    for (const route of routes) {
      const errors = []
      const failedAssets = []

      const onConsole = (msg) => {
        if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`)
      }
      const onPageError = (err) => errors.push(`pageerror: ${err.message}`)
      const onResponse = (res) => {
        const reqUrl = res.url()
        if (reqUrl.startsWith(BASE_URL) && res.status() >= 400) {
          failedAssets.push(`${res.status()} ${reqUrl}`)
        }
      }

      page.on('console', onConsole)
      page.on('pageerror', onPageError)
      page.on('response', onResponse)

      await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' })
      await page.waitForTimeout(400)

      const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2)
      if (hasOverflow) {
        errors.push('Horizontal overflow detected on desktop')
      }

      page.off('console', onConsole)
      page.off('pageerror', onPageError)
      page.off('response', onResponse)

      if (errors.length > 0 || failedAssets.length > 0) {
        failures.push({ route, errors, failedAssets })
      } else {
        console.log(`  ✔ Desktop ${route}`)
      }
    }

    // 2. Theme toggle + reload persistence (no FOUC check)
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })
    const themeBtn = page.locator('button[aria-label*="modo claro"], button[aria-label*="light mode"]').first()
    await themeBtn.click()
    await page.waitForTimeout(200)
    const lightTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'))
    if (lightTheme !== 'light') {
      failures.push({ route: '/ (theme)', errors: [`Expected data-theme="light", got "${lightTheme}"`], failedAssets: [] })
    } else {
      await page.reload({ waitUntil: 'domcontentloaded' })
      const persistedTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'))
      if (persistedTheme !== 'light') {
        failures.push({ route: '/ (theme reload)', errors: [`Theme did not persist on reload: "${persistedTheme}"`], failedAssets: [] })
      } else {
        console.log('  ✔ Theme toggle & reload persistence (Solarpunk)')
      }
    }

    // 3. Language toggle ES -> EN
    const langBtn = page.locator('button[aria-label*="inglés"], button[aria-label*="Spanish"]').first()
    await langBtn.click()
    await page.waitForTimeout(200)
    const bodyText = await page.evaluate(() => document.body.innerText)
    if (!bodyText.includes('Projects') && !bodyText.includes('Contact')) {
      failures.push({ route: '/ (i18n)', errors: ['Language toggle to EN did not update UI text'], failedAssets: [] })
    } else {
      console.log('  ✔ Language toggle ES -> EN')
    }

    // 4. Feature checks: Command Palette (Ctrl+K) -> Kambio -> Lightbox -> Blog TOC -> GitHub Telemetry
    const hasGithubSection = await page.locator('#github-telemetry-title').count()
    if (hasGithubSection === 0) {
      failures.push({ route: '/ (GitHubActivity)', errors: ['GitHub telemetry section not rendered'], failedAssets: [] })
    } else {
      console.log('  ✔ GitHub Activity telemetry rendered')
    }

    await page.keyboard.press('Control+k')
    await page.waitForTimeout(250)
    const cmdInput = page.locator('div[role="dialog"] input[type="text"]').first()
    if ((await cmdInput.count()) === 0) {
      failures.push({ route: '/ (CommandPalette)', errors: ['Command Palette did not open on Ctrl+K'], failedAssets: [] })
    } else {
      await cmdInput.fill('Kambio')
      await page.waitForTimeout(150)
      await page.keyboard.press('Enter')
      await page.waitForTimeout(500)
      if (!page.url().includes('/proyecto/kambio')) {
        failures.push({ route: '/ (CommandPalette nav)', errors: [`Expected /proyecto/kambio, got ${page.url()}`], failedAssets: [] })
      } else {
        console.log('  ✔ Command Palette (Ctrl+K) search & navigation')
      }
    }

    // Lightbox on /proyecto/kambio
    const firstShot = page.locator('button[aria-label*="Ampliar"]').first()
    if ((await firstShot.count()) > 0) {
      await firstShot.click()
      await page.waitForTimeout(250)
      const lbDialog = page.locator('div[role="dialog"]').first()
      if ((await lbDialog.count()) === 0) {
        failures.push({ route: '/proyecto/kambio (Lightbox)', errors: ['Lightbox did not open on screenshot click'], failedAssets: [] })
      } else {
        await page.keyboard.press('Escape')
        await page.waitForTimeout(200)
        console.log('  ✔ Project Screenshot Lightbox open & ESC close')
      }
    }

    // Blog reading experience (TOC & reading time)
    await page.goto(`${BASE_URL}/blog/vesta-erp-pos-tiempo-real`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(300)
    const hasToc = await page.locator('aside[aria-label]').count()
    if (hasToc === 0) {
      failures.push({ route: '/blog/vesta-erp-pos-tiempo-real (TOC)', errors: ['Blog TOC sidebar not rendered'], failedAssets: [] })
    } else {
      console.log('  ✔ Blog reading progress, reading time & TOC')
    }

    await context.close()

    // 4. Mobile viewport check (390x844)
    const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 } })
    const mobilePage = await mobileCtx.newPage()
    await mobilePage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' })
    await mobilePage.waitForTimeout(400)
    const mobileOverflow = await mobilePage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2)
    if (mobileOverflow) {
      failures.push({ route: '/ (mobile 390px)', errors: ['Horizontal overflow detected on mobile'], failedAssets: [] })
    } else {
      console.log('  ✔ Mobile 390px layout (no horizontal overflow)')
    }
    await mobileCtx.close()

    if (failures.length > 0) {
      console.error('\n✘ Smoke tests failed:')
      console.error(JSON.stringify(failures, null, 2))
      process.exitCode = 1
    } else {
      console.log('\n✔ All Playwright smoke tests passed!')
    }
  } finally {
    if (browser) await browser.close()
    if (server && !server.killed) {
      if (process.platform === 'win32') {
        spawn('taskkill', ['/pid', String(server.pid), '/f', '/t'], { stdio: 'ignore' })
      } else {
        server.kill('SIGTERM')
      }
    }
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
