import { test, expect } from '@playwright/test'

test.describe('navigation', () => {
  test.use({ viewport: { width: 375, height: 800 } })

  test('hamburger exposes state, closes on Escape and returns focus', async ({ page }) => {
    await page.goto('/')
    const toggle = page.getByRole('button', { name: /menu/i })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await toggle.click()
    await expect(toggle).toHaveAttribute('aria-expanded', 'true')
    const controls = await toggle.getAttribute('aria-controls')
    expect(controls).toBeTruthy()
    await expect(page.locator(`#${controls}`)).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(toggle).toBeFocused()
  })

  test('menu closes when the viewport grows to desktop', async ({ page }) => {
    await page.goto('/')
    const toggle = page.getByRole('button', { name: /menu/i })
    await toggle.click()
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.setViewportSize({ width: 375, height: 800 })
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})

test.describe('landmarks and structure', () => {
  test.use({ viewport: { width: 1440, height: 900 } })

  test('primary navigation is labelled and marks the current section', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('navigation', { name: /primary/i })).toBeVisible()
    await expect(page.locator('nav a[aria-current="location"]')).toHaveCount(1)
  })

  test('every nav target exists', async ({ page }) => {
    await page.goto('/')
    const hrefs = await page.locator('header a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))
    for (const h of hrefs) await expect(page.locator(h)).toHaveCount(1)
  })

  test('metrics section is a named region with a list of figures', async ({ page }) => {
    await page.goto('/')
    const region = page.getByRole('region', { name: /by the numbers/i })
    await expect(region).toBeAttached()
    await expect(region.getByRole('listitem')).toHaveCount(5)
  })

  test('skill clusters are headings under the Stack h2', async ({ page }) => {
    await page.goto('/')
    const stack = page.locator('#stack')
    await expect(stack.getByRole('heading', { level: 3 })).toHaveCount(4)
  })

  test('external links tell assistive tech they open a new tab', async ({ page }) => {
    await page.goto('/')
    const blank = page.locator('a[target="_blank"]')
    const n = await blank.count()
    expect(n).toBeGreaterThan(0)
    for (let i = 0; i < n; i++) {
      const name = await blank.nth(i).evaluate((a) => (a.textContent ?? '') + ' ' + (a.getAttribute('aria-label') ?? ''))
      expect(name.toLowerCase()).toContain('new tab')
    }
  })

  test('footer offers a way back to the top', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('link', { name: /back to top/i })).toHaveAttribute('href', '#home')
  })

  test('portrait alt text matches the visible name', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('img', { name: /raef hany/i })).toBeVisible()
  })
})

test.describe('metrics grid', () => {
  test.use({ viewport: { width: 375, height: 800 } })

  test('no orphan card: the last metric spans the full row at 2 columns', async ({ page }) => {
    await page.goto('/')
    const items = page.getByRole('region', { name: /by the numbers/i }).getByRole('listitem')
    const last = await items.last().boundingBox()
    const first = await items.first().boundingBox()
    expect(last!.width).toBeGreaterThan(first!.width * 1.8)
  })
})

test('all sections live inside one main landmark', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('main')).toHaveCount(1)
  await expect(page.getByRole('main').locator('section')).toHaveCount(6)
})
