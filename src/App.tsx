import BackgroundScene from '@/components/BackgroundScene'
import Nav from '@/components/Nav'
import HeroSection from '@/components/HeroSection'
import MetricsSection from '@/components/MetricsSection'
import AboutSection from '@/components/AboutSection'
import SkillsSection from '@/components/SkillsSection'
import ProjectsSection from '@/components/ProjectsSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function App() {
  return (
    <>
      {/* Fixed cinematic background — runs through every section */}
      <BackgroundScene />

      {/* Foreground content — every section sits on top of the canvas */}
      <div className="relative z-10 text-foreground">
        <Nav />
        <main>
          <HeroSection />
          <AboutSection />
          <MetricsSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  )
}
