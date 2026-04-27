import { profile } from '@content/profile'
import FadeRise from './FadeRise'

export default function MetricsSection() {
  return (
    <section className="relative px-6 py-16">
      <div className="section-scrim" />
      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center gap-4">
          {profile.metrics.map((m, i) => (
            <FadeRise key={m.label} delay={i * 0.07}>
              <div className="liquid-glass-card rounded-2xl px-8 py-6 text-center min-w-[150px]">
                <p
                  className="text-3xl sm:text-4xl text-foreground font-normal"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  {m.value}
                </p>
                <p className="text-xs text-muted-foreground mt-2 uppercase tracking-wider leading-snug max-w-[120px] mx-auto">
                  {m.label}
                </p>
              </div>
            </FadeRise>
          ))}
        </div>
      </div>
    </section>
  )
}
