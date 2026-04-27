import type { Variants } from "framer-motion";

const SPRING = { type: "spring" as const, stiffness: 260, damping: 22, mass: 0.8 };

export const textVariant = (delay = 0): Variants => ({
  hidden: { y: -40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { ...SPRING, delay } }
});

export const fadeIn = (
  direction: "up" | "down" | "left" | "right" | "none" = "up",
  delay = 0
): Variants => ({
  hidden: {
    x: direction === "left" ? 80 : direction === "right" ? -80 : 0,
    y: direction === "up" ? 80 : direction === "down" ? -80 : 0,
    opacity: 0
  },
  show: { x: 0, y: 0, opacity: 1, transition: { ...SPRING, delay } }
});

export const zoomIn = (delay = 0): Variants => ({
  hidden: { scale: 0.6, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { ...SPRING, delay } }
});

export const slideIn = (
  direction: "up" | "down" | "left" | "right" = "up",
  delay = 0
): Variants => ({
  hidden: {
    x: direction === "left" ? "-100%" : direction === "right" ? "100%" : 0,
    y: direction === "up" ? "100%" : direction === "down" ? "-100%" : 0,
    opacity: 0
  },
  show: { x: 0, y: 0, opacity: 1, transition: { ...SPRING, delay } }
});

export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } }
});

export const wordReveal: Variants = {
  hidden: { y: "110%", opacity: 0, rotate: 6 },
  show: { y: 0, opacity: 1, rotate: 0, transition: SPRING }
};

export const SPRING_HOVER = SPRING;
