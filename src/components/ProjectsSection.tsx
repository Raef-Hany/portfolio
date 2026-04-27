import { featuredProjects } from '@content/projects'
import FadeRise from './FadeRise'

const featured = featuredProjects.slice(0, 2)
const supporting = featuredProjects.slice(2)

export default function ProjectsSection() {
  return (
    <section id="work" className="relative px-6 py-24">
      <div className="section-scrim" />
      <div className="relative max-w-7xl mx-auto">
        <FadeRise>
          <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-3">
            Selected Work
          </p>
          <h2
            className="text-4xl sm:text-5xl font-normal mb-16"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Projects &amp; Systems.
          </h2>
        </FadeRise>

        {/* Featured — large cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((p, i) => (
            <FadeRise key={p.slug} delay={i * 0.1}>
              <div className="liquid-glass-card rounded-3xl p-8 md:p-10 h-full flex flex-col">
                <span className="text-xs text-muted-foreground uppercase tracking-wider mb-5">
                  {p.kicker}
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-normal mb-5 leading-snug"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  {p.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                  {p.summary}
                </p>

                {/* Metrics */}
                {p.metrics && p.metrics.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.metrics.map((m) => (
                      <span
                        key={m}
                        className="liquid-glass rounded-full px-3 py-1 text-xs text-foreground"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                )}

                {/* Stack */}
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="text-xs text-muted-foreground border border-white/10 rounded px-2 py-0.5"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </FadeRise>
          ))}
        </div>

        {/* Supporting — compact grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {supporting.map((p, i) => (
            <FadeRise key={p.slug} delay={i * 0.07}>
              <div className="liquid-glass-card rounded-2xl p-6 h-full flex flex-col">
                <span className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                  {p.kicker}
                </span>
                <h3
                  className="text-xl font-normal mb-3 leading-snug"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  {p.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed mb-5 flex-1">
                  {p.summary}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="text-xs text-muted-foreground border border-white/10 rounded px-2 py-0.5"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </FadeRise>
          ))}
        </div>
      </div>
    </section>
  )
}
