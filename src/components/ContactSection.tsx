import { profile } from '@content/profile'
import FadeRise from './FadeRise'
import { Github, Linkedin, ArrowUpRight } from 'lucide-react'

export default function ContactSection() {
  return (
    <section id="contact" className="relative px-6 py-24">
      <div className="section-scrim" />
      <div className="relative max-w-3xl mx-auto text-center">
        <FadeRise>
          <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-3">
            Get in Touch
          </p>
          <h2
            className="text-4xl sm:text-5xl font-normal mb-6"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Let&apos;s build something.
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed mb-14">
            Open to AI engineering roles: recommendation systems, LLM agents and evaluation.
            Based in Cairo, Egypt and available remotely.
          </p>
        </FadeRise>

        <FadeRise delay={0.15}>
          <div className="liquid-glass-card rounded-3xl p-10 md:p-14">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 text-xl sm:text-2xl md:text-3xl font-normal text-foreground hover:text-muted-foreground transition-colors duration-300 mb-12"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {profile.email}
              <ArrowUpRight className="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
            </a>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass rounded-full px-6 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center gap-2"
              >
                <Github className="w-4 h-4" />
                GitHub<span className="sr-only"> (opens in new tab)</span>
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass rounded-full px-6 py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn<span className="sr-only"> (opens in new tab)</span>
              </a>
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground hover:scale-[1.03] transition-transform duration-200"
              >
                Resume ↗<span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
          </div>
        </FadeRise>
      </div>
    </section>
  )
}
