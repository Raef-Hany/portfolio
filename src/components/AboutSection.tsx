import { profile } from '@content/profile'
import FadeRise from './FadeRise'
import { Github, Linkedin, Mail } from 'lucide-react'

export default function AboutSection() {
  return (
    <section id="about" className="relative px-6 py-24">
      <div className="section-scrim" />
      <div className="relative max-w-7xl mx-auto">
        <FadeRise>
          <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] mb-14">
            About & Background
          </p>
        </FadeRise>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Portrait */}
          <FadeRise>
            <div className="liquid-glass-card rounded-3xl overflow-hidden aspect-[4/5] max-w-sm">
              <img
                src="/images/Raef-Portrait-Pic.jpg"
                alt="Raef Hany"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeRise>

          {/* Bio */}
          <FadeRise delay={0.15}>
            <div className="pt-2">
              <h2
                className="text-4xl sm:text-5xl font-normal leading-tight mb-8"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                AI Product Engineer.
                <br />
                <em className="not-italic text-muted-foreground">
                  Builder at the edge of code and growth.
                </em>
              </h2>

              <p className="text-muted-foreground text-base leading-relaxed mb-5">
                {profile.headline}
              </p>

              <p className="text-muted-foreground text-sm leading-relaxed mb-10">
                Based in Cairo, Egypt — remote-first, GMT+2, open to global teams. I
                specialize in AI-powered recommendation systems, data-enrichment pipelines,
                and product surfaces that convert. My work bridges engineering precision
                with growth strategy.
              </p>

              <div className="flex items-center gap-3">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="liquid-glass rounded-full p-3 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="liquid-glass rounded-full p-3 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="liquid-glass rounded-full p-3 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground hover:scale-[1.03] transition-transform duration-200 ml-2"
                >
                  View Resume
                </a>
              </div>
            </div>
          </FadeRise>
        </div>
      </div>
    </section>
  )
}
