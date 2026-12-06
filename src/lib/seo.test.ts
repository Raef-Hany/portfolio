import { readFileSync, existsSync } from 'node:fs'
import { describe, it, expect } from 'vitest'

const html = readFileSync('index.html', 'utf8')
const jsonLd = () => {
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  if (!m) throw new Error('no JSON-LD block')
  return JSON.parse(m[1])
}

describe('index.html SEO', () => {
  it('has Open Graph title, description, type and image', () => {
    for (const p of ['og:title', 'og:description', 'og:type', 'og:image', 'og:image:alt'])
      expect(html).toContain(`property="${p}"`)
  })
  it('has Twitter card tags', () => {
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain('name="twitter:title"')
  })
  it('uses absolute URLs on the live domain for image and canonical', () => {
    const d = 'https://raef-portfolio-alpha.vercel.app'
    expect(html).toContain(`property="og:image" content="${d}/images/og-raef-portfolio.jpg"`)
    expect(html).toContain(`name="twitter:image" content="${d}/images/og-raef-portfolio.jpg"`)
    expect(html).toContain(`rel="canonical" href="${d}/"`)
    expect(html).toContain(`property="og:url" content="${d}/"`)
    expect(jsonLd().url).toBe(d)
  })
  it('has theme-color', () => expect(html).toContain('name="theme-color"'))
  it('has Person JSON-LD linking LinkedIn and GitHub', () => {
    const d = jsonLd()
    expect(d['@type']).toBe('Person')
    expect(d.name).toBe('Raef Hany')
    expect(d.sameAs).toEqual(
      expect.arrayContaining([
        'https://github.com/Raef-Hany',
        'https://www.linkedin.com/in/raef-hany-samuel-abd-el-masih/',
      ]),
    )
  })
  it('robots.txt allows crawling', () => {
    expect(readFileSync('public/robots.txt', 'utf8')).toMatch(/User-agent: \*\s+Allow: \//)
  })
  it('og image and resume files exist', () => {
    expect(existsSync('public/images/og-raef-portfolio.jpg')).toBe(true)
    expect(existsSync('public/images/resume.pdf')).toBe(true)
  })
})
