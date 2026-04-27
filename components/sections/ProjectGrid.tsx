"use client";

import Image from "next/image";
import { Github } from "lucide-react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { featuredProjects, supportingProjects } from "@/content/projects";
import { profile } from "@/content/profile";
import { fadeIn, staggerContainer } from "@/lib/motion";

const projects = [...featuredProjects, ...supportingProjects];

const tagColors = ["text-ember", "text-flame", "text-peach", "text-secondary"];

export function ProjectGrid() {
  return (
    <motion.section
      id="work"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
      variants={staggerContainer(0.08)}
      className="relative z-0 mx-auto max-w-7xl px-6 py-16 sm:px-16 sm:py-24"
    >
      <motion.div variants={fadeIn("up")}>
        <p className="section-kicker">{"// work \u00b7 shipped"}</p>
        <h2 className="section-title mt-2">Selected Projects.</h2>
      </motion.div>

      <motion.p variants={fadeIn("up", 0.1)} className="mt-3 max-w-3xl font-mono text-[14px] leading-[26px] text-secondary">
        AI SaaS, recommendation engines, enrichment APIs, segmentation, forecasting, enterprise systems. Real constraints, measurable outcomes.
      </motion.p>

      <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div key={project.slug} variants={fadeIn("up", index * 0.05)}>
            <Tilt glareEnable={false} tiltEnable tiltMaxAngleX={6} tiltMaxAngleY={6} className="h-full">
              <article className="flex h-full flex-col rounded-md border-4 border-ember/60 bg-black-100 p-5 transition-colors hover:border-ember">
                <div className="relative h-[200px] w-full overflow-hidden rounded-sm border-2 border-ember/40 bg-tertiary">
                  <Image src={project.media.poster} alt={project.media.label} fill unoptimized className="object-cover opacity-80" />
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-md bg-ember text-white transition-transform hover:scale-105"
                    aria-label={`Open ${project.title} source`}
                  >
                    <Github className="h-5 w-5" />
                  </a>
                </div>

                <div className="mt-5 flex flex-1 flex-col">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-flame">{project.kicker}</p>
                  <h3 className="mt-2 font-display text-[22px] leading-tight text-white">{project.title}</h3>
                  <p className="mt-3 font-mono text-[13px] leading-[22px] text-secondary">{project.summary}</p>

                  {project.metrics && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.metrics.slice(0, 3).map((metric) => (
                        <span key={metric} className="rounded-sm border-2 border-ember/60 bg-primary px-2 py-1 font-mono text-[11px] font-semibold text-ember">
                          {metric}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-5">
                    {project.stack.slice(0, 5).map((tag, tagIndex) => (
                      <span key={tag} className={`font-mono text-[12px] ${tagColors[tagIndex % tagColors.length]}`}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
