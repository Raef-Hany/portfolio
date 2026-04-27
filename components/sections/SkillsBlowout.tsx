"use client";

import { motion } from "framer-motion";
import { SkillSphere } from "@/components/three/SkillSphere";
import { profile } from "@/content/profile";
import { fadeIn, staggerContainer } from "@/lib/motion";

export function SkillsBlowout() {
  const allTags = profile.skills.flatMap((cluster) => cluster.items);

  return (
    <motion.section
      id="stack"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer(0.1)}
      className="relative z-0 mx-auto max-w-7xl px-6 py-16 sm:px-16 sm:py-24"
    >
      <motion.div variants={fadeIn("up")} className="mb-14">
        <p className="section-kicker">{"// stack \u00b7 tools"}</p>
        <h2 className="section-title mt-2">Technologies.</h2>
      </motion.div>

      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={fadeIn("right")} className="rounded-md border-4 border-ember/60 bg-black-100 p-4 md:p-6">
          <SkillSphere tags={allTags} />
        </motion.div>

        <motion.div variants={staggerContainer(0.08)} className="grid gap-4 sm:grid-cols-2">
          {profile.skills.map((cluster, index) => (
            <motion.div key={cluster.cluster} variants={fadeIn("up", index * 0.05)} className="rounded-md border-4 border-ember/40 bg-primary p-5 transition-colors hover:border-ember">
              <h3 className="font-display text-lg text-ember">{cluster.cluster}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {cluster.items.map((item) => (
                  <span key={item} className="rounded-sm border-2 border-ember/40 bg-black-100 px-2 py-1 font-mono text-[11px] text-secondary">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
