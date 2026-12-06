import { test, expect, type Page } from '@playwright/test'

/** Fail on any console error or uncaught page error. */
function trackErrors(page: Page) {
  const errors: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(String(e)))
  return errors
}

/** Records frame requests; bytes are filled in when each request finishes. */
function trackFrames(page: Page) {
  const frames: { url: string; bytes: number; status?: number }[] = []
  const byReq = new Map<unknown, { url: string; bytes: number }>()
  page.on('request', (r) => {
    if (!r.url().includes('/frames/')) return
    const f: { url: string; bytes: number; status?: number } = { url: r.url(), bytes: 0 }
    byReq.set(r, f)
    frames.push(f)
  })
  page.on('response', (res) => {
    const f = byReq.get(res.request())
    if (f) f.status = res.status()
  })
  page.on('requestfinished', async (r) => {
    const f = byReq.get(r)
    if (f) f.bytes = (await r.sizes().catch(() => null))?.responseBodySize ?? 0
  })
  return frames
}

const heroHeading = (page: Page) => page.getByRole('heading', { level: 1, name: /I build AI systems/ })
const canvasTransform = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.querySelector('canvas')!).transform)

/** Resolve after `ms` of in-page time via rAF (lets any tween finish). */
const settle = (page: Page, ms: number) =>
  page.evaluate(
    (t) =>
      new Promise<void>((res) => {
        const start = performance.now()
        const tick = () => (performance.now() - start >= t ? res() : requestAnimationFrame(tick))
        tick()
      }),
    ms,
  )

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } })

  test('hero text is visible immediately and parallax does not move the canvas', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/')
    // Visible without waiting for the loader (opacity 1 right away).
    await expect(heroHeading(page)).toHaveCSS('opacity', '1', { timeout: 1000 })
    await expect(page.getByRole('progressbar')).toBeHidden()
    const before = await canvasTransform(page)
    await page.mouse.move(100, 100)
    await page.mouse.move(1300, 800)
    await settle(page, 1500)
    expect(await canvasTransform(page)).toBe(before)
    expect(errors).toEqual([])
  })

  test('loads a single static frame', async ({ page }) => {
    const frames = trackFrames(page)
    await page.goto('/')
    await expect(page.getByRole('progressbar')).toBeHidden()
    await settle(page, 1000)
    expect(frames.length).toBe(1)
  })
})

test.describe('motion allowed', () => {
  test.use({ reducedMotion: 'no-preference', viewport: { width: 1440, height: 900 } })

  test('mouse parallax does move the canvas (control)', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('progressbar')).toBeHidden()
    const before = await canvasTransform(page)
    await page.mouse.move(100, 100)
    await page.mouse.move(1300, 800)
    await expect.poll(() => canvasTransform(page)).not.toBe(before)
  })
})

test.describe('mobile 375px', () => {
  test.use({ viewport: { width: 375, height: 667 }, reducedMotion: 'no-preference' })

  test('uses plane-sm and stays under 5MB before the loader disappears', async ({ page }) => {
    const errors = trackErrors(page)
    const frames = trackFrames(page)
    await page.goto('/')
    const bar = page.getByRole('progressbar')
    await expect(bar).toHaveAttribute('aria-valuenow', /\d+/)
    await expect(bar).toBeHidden()
    const snapshot = [...frames]
    expect(snapshot.length).toBeGreaterThan(0)
    expect(frames.every((f) => f.url.includes('/frames/plane-sm/'))).toBe(true)
    expect(frames.filter((f) => f.status !== 200 && f.status !== undefined)).toEqual([])
    const total = snapshot.reduce((n, f) => n + f.bytes, 0)
    expect(total).toBeLessThan(5 * 1024 * 1024)
    expect(errors).toEqual([])
  })
})

test.describe('desktop 1440px', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })

  test('uses the full frame set', async ({ page }) => {
    const frames = trackFrames(page)
    await page.goto('/')
    await expect(page.getByRole('progressbar')).toBeHidden()
    expect(frames.length).toBeGreaterThan(0)
    expect(frames.every((f) => f.url.includes('/frames/plane/'))).toBe(true)
    expect(frames.filter((f) => f.status !== 200 && f.status !== undefined)).toEqual([])
    expect(frames.some((f) => f.url.includes('plane-sm'))).toBe(false)
  })
})

const frameUrlRe = /\/frames\/plane(-sm)?\/ezgif-frame-(\d+)\.jpg/

test.describe('loader accessibility', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })

  test('announces progress politely while frames are held, then goes away', async ({ page }) => {
    let release!: () => void
    const gate = new Promise<void>((r) => (release = r))
    await page.route(frameUrlRe, async (route) => {
      await gate
      await route.continue()
    })
    await page.goto('/')
    const status = page.getByRole('status')
    await expect(status).toHaveAttribute('aria-live', 'polite')
    await expect(status).toHaveText('Loading scene, 0 percent')
    release()
    await expect(page.getByRole('progressbar')).toBeHidden()
  })
})

test.describe('failed frames', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })

  test('a permanently failing frame is retried once and the loader still finishes', async ({ page }) => {
    const hits: string[] = []
    await page.route(/ezgif-frame-009\.jpg/, async (route) => {
      hits.push(route.request().url())
      await route.abort('failed')
    })
    await page.goto('/')
    await expect(page.getByRole('progressbar')).toBeHidden()
    expect(hits.length).toBe(2)
    // the scene still renders (a canvas exists and is sized)
    await expect(page.locator('canvas')).toHaveJSProperty('width', 1440)
  })
})

test.describe('idle loop and unmount', () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' })

  test('stops drawing when idle and resumes on scroll', async ({ page }) => {
    await page.addInitScript(() => {
      const w = window as unknown as { __draws: number }
      w.__draws = 0
      const orig = CanvasRenderingContext2D.prototype.drawImage
      CanvasRenderingContext2D.prototype.drawImage = function (...a: Parameters<typeof orig>) {
        w.__draws++
        return (orig as (...x: unknown[]) => void).apply(this, a)
      }
    })
    await page.goto('/')
    await expect(page.getByRole('progressbar')).toBeHidden()
    const canvas = page.locator('canvas')
    await expect(canvas).toHaveAttribute('data-scrub', 'idle')
    const draws = () => page.evaluate(() => (window as unknown as { __draws: number }).__draws)
    const before = await draws()
    await settle(page, 400)
    expect(await draws()).toBe(before)
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await expect(canvas).toHaveAttribute('data-scrub', 'active')
    await expect(canvas).toHaveAttribute('data-scrub', 'idle')
    const after = await draws()
    expect(after).toBeGreaterThan(before)
    await settle(page, 400)
    expect(await draws()).toBe(after)
  })

  test('StrictMode double mount does not request any frame twice', async ({ page }) => {
    const urls: string[] = []
    page.on('request', (r) => {
      if (frameUrlRe.test(r.url())) urls.push(r.url())
    })
    await page.goto('/')
    await expect(page.getByRole('progressbar')).toBeHidden()
    const dupes = urls.filter((u, i) => urls.indexOf(u) !== i)
    expect(dupes).toEqual([])
  })
})

test.describe('parallax edge exposure', () => {
  test.use({ viewport: { width: 375, height: 667 }, reducedMotion: 'no-preference' })

  test('offset never exceeds (scale-1)*viewport/2 at 375px', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('progressbar')).toBeHidden()
    await page.mouse.move(0, 0)
    await page.mouse.move(375, 667)
    await settle(page, 1600)
    const [tx, ty] = await page.evaluate(() => {
      const m = new DOMMatrix(getComputedStyle(document.querySelector('canvas')!).transform)
      return [m.e, m.f]
    })
    expect(Math.abs(tx)).toBeLessThanOrEqual(7.5 + 0.01)
    expect(Math.abs(ty)).toBeLessThanOrEqual(13.34 + 0.01)
    expect(Math.abs(tx)).toBeGreaterThan(7) // actually moved, i.e. clamped not disabled
  })
})
