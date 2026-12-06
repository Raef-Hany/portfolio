import { workProjects, sideProjects, experimentProjects, type Project } from '@content/projects'
import FadeRise from './FadeRise'

function MetricBadge({ value }: { value: string }) {
  return <span className="liquid-glass rounded-full px-3 py-1 text-xs text-foreground tabular-nums">{value}</span>
}

function StackBadge({ value }: { value: string }) {
  return <span className="text-xs text-muted-foreground border border-white/10 rounded px-2 py-0.5 hover:border-white/30 hover:text-foreground transition-colors duration-200">{value}</span>
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <div className="liquid-glass-card rounded-3xl p-8 md:p-10 h-full flex flex-col group hover:scale-[1.01] transition-transform duration-300">
      <span className="text-xs text-muted-foreground uppercase tracking-[0.18em] mb-5">{p.kicker}</span>
      <h4 className="text-2xl sm:text-3xl font-normal mb-5 leading-snug" style={{ fontFamily: "'Instrument Serif', serif" }}>{p.title}</h4>
      <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">{p.summary}</p>
      {p.metrics && p.metrics.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {p.metrics.map(m => <MetricBadge key={m} value={m} />)}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {p.stack.map(s => <StackBadge key={s} value={s} />)}
      </div>
    </div>
  )
}

function CompactCard({ p }: { p: Project }) {
  return (
    <div className="liquid-glass-card rounded-2xl p-6 h-full flex flex-col group hover:scale-[1.015] transition-transform duration-300">
      <span className="text-xs text-muted-foreground uppercase tracking-[0.18em] mb-3">{p.kicker}</span>
      <h4 className="text-xl font-normal mb-3 leading-snug" style={{ fontFamily: "'Instrument Serif', serif" }}>{p.title}</h4>
      <p className="text-muted-foreground text-xs leading-relaxed mb-5 flex-1">{p.summary}</p>
      {p.metrics && p.metrics.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {p.metrics.slice(0, 3).map(m => <span key={m} className="text-xs text-foreground/80 bg-white/5 rounded-full px-2 py-0.5 tabular-nums">{m}</span>)}
        </div>
      )}
      <div className="flex flex-wrap gap-1.5">
        {p.stack.slice(0, 5).map(s => <StackBadge key={s} value={s} />)}
      </div>
    </div>
  )
}

function GroupHeading({ kicker, title, count }: { kicker: string; title: string; count: number }) {
  return (
    <div className="flex items-end justify-between mb-8 mt-20">
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-[0.25em] mb-2">{kicker}</p>
        <h3 className="text-2xl sm:text-3xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>{title}</h3>
      </div>
      <span className="text-xs text-muted-foreground tabular-nums">{String(count).padStart(2, '0')}</span>
    </div>
  )
}

export default function ProjectsSection() {
  const featured = workProjects.slice(0, 2)
  const supporting = workProjects.slice(2)
  return (
    <section id="work" className="relative px-6 py-32">
      <div className="section-scrim" />
      <div className="relative max-w-7xl mx-auto">
        <FadeRise>
          <p className="text-xs text-muted-foreground uppercase tracking-[0.25em] mb-3">Selected Work</p>
          <h2 className="text-4xl sm:text-5xl font-normal mb-4" style={{ fontFamily: "'Instrument Serif', serif" }}>Projects &amp; Systems.</h2>
          <p className="text-muted-foreground text-base max-w-2xl mb-2">Production AI systems shipped at CyberAgora, plus side products and engineering experiments built on my own time.</p>
        </FadeRise>
        <GroupHeading kicker="01 — Production work" title="AI & data systems at CyberAgora." count={workProjects.length} />
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((p, i) => <FadeRise key={p.slug} delay={i * 0.08}><FeaturedCard p={p} /></FadeRise>)}
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {supporting.map((p, i) => <FadeRise key={p.slug} delay={i * 0.07}><CompactCard p={p} /></FadeRise>)}
        </div>
        <GroupHeading kicker="02 — Side projects" title="Products I designed and shipped." count={sideProjects.length} />
        <div className="grid md:grid-cols-2 gap-6">
          {sideProjects.map((p, i) => <FadeRise key={p.slug} delay={i * 0.08}><FeaturedCard p={p} /></FadeRise>)}
        </div>
        <GroupHeading kicker="03 — Engineering experiments" title="Research, coursework & explorations." count={experimentProjects.length} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {experimentProjects.map((p, i) => <FadeRise key={p.slug} delay={i * 0.05}><CompactCard p={p} /></FadeRise>)}
        </div>
      </div>
    </section>
  )
}
