"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/motion";

const experiences = [
  {
    date: "Foundation",
    title: "Computer Science + creative systems",
    company: "The American University in Cairo",
    points: [
      "Built CS foundations in algorithms, data, machine learning, and production software.",
      "Brought a music and storytelling background into product design and launch thinking."
    ]
  },
  {
    date: "Production AI",
    title: "Recommendation and data products",
    company: "Lead Generation, RaabetXtrct, CustomerSegmentation",
    points: [
      "Built recommendation engines, drug-data enrichment APIs, persona generation, and tenant-aware services.",
      "Worked with real metrics including 1M customers, 26K+ products, and measured accuracy/precision narratives."
    ]
  },
  {
    date: "Growth systems",
    title: "AI SaaS and launch surfaces",
    company: "Job Applier SaaS and OSS platforms",
    points: [
      "Built full-stack dashboards, workflow automation, analytics, auth, billing, and product operations surfaces.",
      "Paired engineering with positioning, conversion UX, SEO/AEO, and launch-ready assets."
    ]
  }
];

export function AboutTimeline() {
  return (
    <motion.section
      id="about"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
      variants={staggerContainer(0.12)}
      className="relative z-0 mx-auto max-w-7xl px-6 py-16 sm:px-16 sm:py-24"
    >
      <motion.div variants={fadeIn("up")}>
        <p className="section-kicker">{"// about \u00b7 raef hany"}</p>
        <h2 className="section-title mt-2">About &amp; Experience.</h2>
      </motion.div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[340px_1fr]">
        <motion.div variants={fadeIn("right")} className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-md border-4 border-ember bg-tertiary shadow-[0_24px_60px_-25px_rgba(234,88,11,0.55)]">
            <Image
              src="/images/Raef-Portrait-Pic.jpg"
              alt="Raef Hany"
              width={680}
              height={820}
              unoptimized
              priority
              className="h-auto w-full object-cover grayscale"
            />
            <div className="border-t-4 border-ember p-5">
              <p className="font-display text-lg text-white">Raef Hany</p>
              <p className="mt-1 font-mono text-xs leading-6 text-secondary">AI product engineer based in Cairo. Open to global teams.</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={staggerContainer(0.12)} className="relative border-l-4 border-ember/40 pl-8">
          {experiences.map((item, index) => (
            <motion.article key={item.title} variants={fadeIn("left", index * 0.08)} className="relative mb-10 rounded-md border-4 border-ember/30 bg-black-100 p-6">
              <span className="absolute -left-[44px] top-7 flex h-7 w-7 items-center justify-center rounded-md bg-ember shadow-ember">
                <span className="h-3 w-3 rounded-sm bg-flame" />
              </span>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-flame">{item.date}</p>
              <h3 className="mt-3 font-display text-[22px] text-white">{item.title}</h3>
              <p className="font-mono text-[13px] text-secondary">{item.company}</p>
              <ul className="ml-5 mt-5 list-disc space-y-2">
                {item.points.map((point) => (
                  <li key={point} className="pl-1 text-[14px] leading-6 tracking-wide text-white-100/90 marker:text-ember">
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
