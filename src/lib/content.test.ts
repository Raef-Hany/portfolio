import { readFileSync, readdirSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { profile } from '../../content/profile'
import { workProjects, sideProjects, experimentProjects } from '../../content/projects'

const list = (d: string, ext: string) =>
  readdirSync(d).filter((f) => f.endsWith(ext)).map((f) => `${d}/${f}`)
const files = [
  ...list('content', '.ts'),
  ...list('src/components', '.tsx'),
  ...list('src/lib', '.ts').filter((f) => !f.endsWith('content.test.ts')),
  ...list('e2e', '.ts'),
  'src/App.tsx',
  'index.html',
  'README.md',
  'public/robots.txt',
]
const text = (f: string) => readFileSync(f, 'utf8')
const all = files.map(text).join('\n')
const EM = '—'
const EN = '–'

describe('no em/en dashes in user-facing sources', () => {
  for (const f of files)
    it(f, () => {
      const t = text(f)
      expect(t.includes(EM), `${f} has em dash`).toBe(false)
      expect(t.includes(EN), `${f} has en dash`).toBe(false)
    })
})

describe('metrics', () => {
  it('has exactly 5 non-empty cards', () => {
    expect(profile.metrics).toHaveLength(5)
    for (const m of profile.metrics) {
      expect(m.value.trim()).not.toBe('')
      expect(m.label.trim()).not.toBe('')
      expect(m.context.trim()).not.toBe('')
    }
  })
})

describe('stale claims removed', () => {
  for (const s of ['AI Product Engineer', '90.3%', '335', 'SAR', '83.7%', '4×', '1,023'])
    it(`absent: ${s}`, () => expect(all).not.toContain(s))
})

describe('resume facts present', () => {
  const content = [JSON.stringify(profile), JSON.stringify([...workProjects, ...sideProjects, ...experimentProjects]), text('index.html'), text('src/components/AboutSection.tsx')].join('\n')
  for (const s of ['28.6%', '2.66', '170K', 'Empower', 'CyberAgora', 'WebDBTech', 'Paradroid', 'Lattica', '126', '392', '109 ms', 'AI Engineer'])
    it(`present: ${s}`, () => expect(content).toContain(s))
  it('skills follow resume groups', () => {
    expect(profile.skills.map((s) => s.cluster)).toEqual([
      'AI Engineering & Governance', 'Backend & Cloud', 'Blockchain', 'Spoken Languages',
    ])
  })
  it('projects have no url fields and sections are non-empty', () => {
    for (const p of [...workProjects, ...sideProjects, ...experimentProjects]) expect(p).not.toHaveProperty('url')
    expect(workProjects.length).toBeGreaterThan(0)
  })
})

describe('resume pdf', () => {
  it('is the uploaded AI Engineer resume', () => {
    const a = readFileSync('public/images/resume.pdf')
    const b = readFileSync('/mnt/user-data/uploads/93ec4eb8-Raef_Hany_AI_Engineer.pdf')
    expect(a.equals(b)).toBe(true)
  })
})
