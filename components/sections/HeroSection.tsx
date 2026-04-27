"use client";

import { motion } from "framer-motion";
import { HeroOrbit } from "@/components/three/HeroOrbit";
import { EnergeticButton } from "@/components/ui/EnergeticButton";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { profile } from "@/content/profile";

export function HeroSection() {
  return (
    <section id="top" className="relative mx-auto min-h-[760px] w-full overflow-hidden bg-hero-pattern lg:min-h-screen">
      <div className="absolute inset-0 grid-overlay opacity-30" />

      <div className="absolute inset-x-0 top-[108px] z-10 mx-auto flex max-w-7xl flex-row items-start gap-5 px-6 sm:top-[120px] sm:px-16">
        <div className="mt-5 flex flex-col items-center justify-center">
          <div className="h-5 w-5 rounded-sm bg-ember shadow-ember" />
          <div className="violet-gradient h-40 w-1 sm:h-80" />
        </div>

        <motion.div variants={staggerContainer(0.08, 0.1)} initial="hidden" animate="show" className="max-w-3xl">
          <motion.p variants={fadeIn("up", 0.05)} className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.32em] text-flame sm:text-[13px]">
            {"// ai product engineer \u00b7 cairo \u00b7 gmt+2"}
          </motion.p>
          <motion.h1 variants={fadeIn("up", 0.12)} className="mt-2 font-display text-[44px] leading-[1.05] text-white xs:text-[54px] sm:text-[68px] lg:text-[88px] lg:leading-[92px]">
            Raef <span className="text-ember">Hany.</span>
          </motion.h1>
          <motion.p variants={fadeIn("up", 0.2)} className="mt-6 max-w-2xl font-mono text-[15px] leading-[26px] text-white-100/85 sm:text-[17px] sm:leading-[30px] lg:text-[19px] lg:leading-[34px]">
            I build recommendation engines on 1M-customer datasets, ship enrichment APIs with 335&times; cache speedups, and run AI SaaS workflows end-to-end. Code, data, and growth in one stack.
          </motion.p>
          <motion.div variants={fadeIn("up", 0.28)} className="mt-8 flex flex-wrap gap-4">
            <EnergeticButton as="a" href="#work" variant="primary">View projects -&gt;</EnergeticButton>
            <EnergeticButton as="a" href={profile.links.resume} download variant="ghost">Download resume</EnergeticButton>
          </motion.div>
        </motion.div>
      </div>

      <HeroOrbit />

      <div className="absolute bottom-10 z-20 flex w-full items-center justify-center">
        <a href="#overview" aria-label="Scroll to overview">
          <div className="flex h-[64px] w-[35px] items-start justify-center rounded-md border-4 border-ember p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
              className="mb-1 h-3 w-3 rounded-sm bg-ember"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
