"use client";

import { motion } from "framer-motion";
import { profile } from "@/content/profile";
import { fadeIn, staggerContainer } from "@/lib/motion";

export function MetricsBlock() {
  return (
    <motion.section
      id="overview"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={staggerContainer(0.12)}
      className="relative z-0 mx-auto max-w-7xl px-6 py-16 sm:px-16 sm:py-24"
    >
      <motion.div variants={fadeIn("up")} className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="section-kicker">{"// numbers \u00b7 shipped"}</p>
          <h2 className="section-title mt-3">Real systems. Measured outcomes.</h2>
        </div>
        <p className="font-mono text-[15px] leading-[28px] text-secondary lg:mt-12">
          {profile.headline}
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer(0.06)}
        className="mt-14 grid grid-cols-1 gap-0 border-y-4 border-ember sm:grid-cols-2 lg:grid-cols-5"
      >
        {profile.metrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            variants={fadeIn("up", index * 0.05)}
            className={`flex flex-col justify-between p-7 sm:p-8 ${
              index < profile.metrics.length - 1 ? "border-b-4 border-ember/40 sm:border-b-0 lg:border-r-4 lg:border-ember/40" : ""
            } ${index === 1 ? "sm:border-b-4 sm:border-ember/40 lg:border-b-0" : ""} ${
              index === 2 ? "sm:border-r-4 sm:border-ember/40 lg:border-r-4" : ""
            }`}
          >
            <div className="font-display text-[44px] leading-none text-ember sm:text-[52px]">{metric.value}</div>
            <div className="mt-5 font-mono text-[12px] uppercase tracking-[0.22em] text-secondary">{metric.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
