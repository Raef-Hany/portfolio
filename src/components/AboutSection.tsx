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
            Who I am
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
                Hi, I'm Raef.
                <br />
                <em className="not-italic text-muted-foreground">
                  I build AI systems that ship.
                </em>
              </h2>

              <p className="text-muted-foreground text-base leading-relaxed mb-5">
                {profile.headline}
              </p>

              <p className="text-muted-foreground text-sm leading-relaxed mb-10">
                Based in Cairo, Egypt. R&amp;D Engineer (Applied AI &amp; Full-Stack Systems) at CyberAgora since June 2025, where I built a two-way recommendation engine for a pharmacy retailer and a water-delivery company, and a read-only analytics agent for WhatsApp and Slack. Since December 2023 I have also built back ends and blockchain integrations at WebDBTech (part-time, project-based). I measure my work honestly, down to catching my own data leak.
              </p>

              <p className="text-muted-foreground text-sm leading-relaxed mb-10">
                <span className="text-foreground/80">Education:</span> {profile.education.degree}, {profile.education.school}, {profile.education.dates}. {profile.education.note}</p>

              <div className="flex items-center gap-3">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (opens in new tab)"
                  className="liquid-glass rounded-full p-3 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in new tab)"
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
                  View Resume<span className="sr-only"> (opens in new tab)</span>
                </a>
              </div>
            </div>
          </FadeRise>
        </div>
      </div>
    </section>
  )
}
