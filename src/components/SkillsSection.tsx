import { profile } from '@content/profile'
import FadeRise from './FadeRise'

export default function SkillsSection() {
  return (
    <section id="stack" className="relative px-6 py-24">
      <div className="section-scrim" />
      <div className="relative max-w-7xl mx-auto">
        <FadeRise>
          <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-3">
            Technical Stack
          </p>
          <h2
            className="text-4xl sm:text-5xl font-normal mb-16"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Tools &amp; Disciplines.
          </h2>
        </FadeRise>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {profile.skills.map((cluster, i) => (
            <FadeRise key={cluster.cluster} delay={i * 0.07}>
              <div className="liquid-glass-card rounded-2xl p-6 h-full">
                <h3 className="text-xs font-normal text-muted-foreground uppercase tracking-wider mb-5">
                  {cluster.cluster}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cluster.items.map((item) => (
                    <span
                      key={item}
                      className="liquid-glass rounded-full px-3 py-1 text-xs text-muted-foreground"
                    >
                      {item}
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
