"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, FileText, Github, Linkedin, Mail } from "lucide-react";
import { ContactGlobe } from "@/components/three/ContactGlobe";
import { profile } from "@/content/profile";
import { fadeIn, slideIn, staggerContainer } from "@/lib/motion";

export function ContactScene() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative z-0 mx-auto max-w-7xl px-6 py-16 sm:px-16 sm:py-24">
      <div className="flex flex-col-reverse gap-10 overflow-hidden xl:flex-row">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={slideIn("left", 0.1)}
          className="flex-[0.75] rounded-md border-4 border-ember bg-primary p-8"
        >
          <p className="section-kicker">{"// contact"}</p>
          <h2 className="section-title mt-2">Get in touch.</h2>

          <motion.div variants={staggerContainer(0.08)} className="mt-12 flex flex-col gap-4">
            <motion.button
              variants={fadeIn("up", 0.05)}
              type="button"
              onClick={copyEmail}
              className="flex w-full items-center justify-between gap-4 rounded-sm border-4 border-ember/50 bg-black-100 px-6 py-4 text-left font-mono text-sm text-white transition-colors hover:border-ember"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-ember" />
                <span className="truncate">{profile.email}</span>
              </span>
              {copied ? <Check className="h-5 w-5 shrink-0 text-flame" /> : <Copy className="h-5 w-5 shrink-0 text-secondary" />}
            </motion.button>

            {[
              { label: "LinkedIn", href: profile.links.linkedin, Icon: Linkedin, external: true },
              { label: "GitHub", href: profile.links.github, Icon: Github, external: true },
              { label: "Resume", href: profile.links.resume, Icon: FileText, download: true }
            ].map(({ label, href, Icon, external, download }, index) => (
              <motion.a
                key={label}
                variants={fadeIn("up", 0.1 + index * 0.05)}
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                {...(download ? { download: true } : {})}
                className="flex items-center gap-3 rounded-sm border-4 border-ember/50 bg-black-100 px-6 py-4 font-mono text-sm uppercase tracking-[0.2em] text-white transition-colors hover:border-ember hover:text-ember"
              >
                <Icon className="h-5 w-5 text-ember" />
                {label}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={slideIn("right", 0.15)}
          className="relative h-[350px] overflow-hidden rounded-md border-4 border-ember/60 bg-primary md:h-[520px] xl:h-auto xl:flex-1"
        >
          <ContactGlobe />
        </motion.div>
      </div>
    </section>
  );
}
