import { StarField } from "@/components/three/StarField";
import { SiteNav } from "@/components/sections/SiteNav";
import { HeroSection } from "@/components/sections/HeroSection";
import { MetricsBlock } from "@/components/sections/MetricsBlock";
import { AboutTimeline } from "@/components/sections/AboutTimeline";
import { SkillsBlowout } from "@/components/sections/SkillsBlowout";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { ContactScene } from "@/components/sections/ContactScene";
import { SiteFooter } from "@/components/sections/SiteFooter";

export default function Home() {
  return (
    <div className="relative z-0 bg-primary">
      <StarField />
      <SiteNav />
      <HeroSection />
      <MetricsBlock />
      <AboutTimeline />
      <SkillsBlowout />
      <ProjectGrid />
      <ContactScene />
      <SiteFooter />
    </div>
  );
}
