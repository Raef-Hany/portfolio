import { profile } from '@content/profile'
import FadeRise from './FadeRise'

export default function MetricsSection() {
  return (
    <section id="metrics" aria-labelledby="metrics-eyebrow" className="relative px-6 py-20">
      <div className="section-scrim" />
      <div className="relative max-w-7xl mx-auto">
        <FadeRise>
          <p id="metrics-eyebrow" className="text-xs text-muted-foreground uppercase tracking-[0.25em] mb-3">By the numbers</p>
          <h2 className="text-3xl sm:text-4xl font-normal mb-2" style={{ fontFamily: "'Instrument Serif', serif" }}>Numbers from the work.</h2>
          <p className="text-muted-foreground text-sm mb-12 max-w-lg">From my work at CyberAgora. Recommendation numbers come from time-based hold-out evaluation, not a leaky split.</p>
        </FadeRise>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {profile.metrics.map((m, i) => (
            <li key={m.label} className="last:col-span-2 sm:last:col-span-1">
            <FadeRise delay={i * 0.07}>
              <div className="liquid-glass-card rounded-2xl px-6 py-7 flex flex-col h-full">
                <p
                  className="text-3xl sm:text-4xl text-foreground font-normal mb-2 tabular-nums"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  {m.value}
                </p>
                <p className="text-sm text-foreground/80 leading-snug mb-3">
                  {m.label}
                </p>
                <p className="text-xs text-muted-foreground leading-snug mt-auto">{m.context}</p>
              </div>
            </FadeRise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
