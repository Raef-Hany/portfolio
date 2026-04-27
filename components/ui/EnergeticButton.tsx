"use client";

import { forwardRef, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { twMerge } from "tailwind-merge";

type Variant = "primary" | "ghost" | "cream";

type Props = Omit<HTMLMotionProps<"button">, "children"> & {
  variant?: Variant;
  children: ReactNode;
  as?: "button" | "a";
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
};

const base =
  "relative inline-flex items-center justify-center gap-3 rounded-md px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-all duration-150 focus-visible:outline-ember";

const variants: Record<Variant, string> = {
  primary:
    "border-4 border-ember bg-ember text-white hover:bg-primary hover:text-ember",
  ghost:
    "border-4 border-ember bg-transparent text-ember hover:bg-ember hover:text-white",
  cream:
    "border-4 border-ember bg-cream text-primary hover:bg-flame"
};

export const EnergeticButton = forwardRef<HTMLButtonElement, Props>(function EB(
  { variant = "primary", children, className, as = "button", href, download, target, rel, ...rest },
  ref
) {
  const cls = twMerge(base, variants[variant], className);
  const motionProps = {
    whileHover: { y: -3 },
    whileTap: { scale: 0.98 },
    transition: { type: "spring" as const, stiffness: 360, damping: 24 }
  };

  if (as === "a") {
    return (
      <motion.a
        href={href}
        download={download}
        target={target}
        rel={rel}
        className={cls}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button ref={ref} className={cls} {...motionProps} {...rest}>
      {children}
    </motion.button>
  );
});
