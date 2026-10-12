import { motion, useReducedMotion } from "motion/react";

/**
 * Hand-drawn marks around the portrait that draw themselves in once, after
 * the photo has arrived. Stroke only, in --brand, so they read as pen on the
 * page rather than stickers on it. The record and the music notes are for
 * the DJing in the intro, the laptop for the coding. With reduced motion they are simply there, already drawn.
 */
const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Draw({ d, delay, duration = 0.6 }: { d: string; delay: number; duration?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.path
      d={d}
      {...STROKE}
      initial={reduced ? false : { pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{
        pathLength: { duration, ease: "easeInOut", delay },
        opacity: { duration: 0.01, delay },
      }}
    />
  );
}

export function PortraitDoodles() {
  const reduced = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 text-brand">
      {/* A record, top right, spinning slowly once it is drawn. The grooves
          are partial arcs so the spin is actually visible. */}
      <motion.svg
        viewBox="0 0 48 48"
        className="absolute -top-8 -right-8 w-16 h-16"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear", delay: 2.6 }}
      >
        <Draw d="M24 4 A20 20 0 1 1 23.9 4" delay={1.4} duration={0.7} />
        <Draw d="M24 10 A14 14 0 0 1 38 24" delay={2} duration={0.3} />
        <Draw d="M24 38 A14 14 0 0 1 10 24" delay={2.2} duration={0.3} />
        <Draw d="M24 18 A6 6 0 1 1 23.9 18" delay={2.4} duration={0.3} />
        <Draw d="M24 24 L24.4 24.4" delay={2.6} duration={0.1} />
      </motion.svg>

      {/* A laptop with code on it, bottom right: fixing turned into coding. */}
      <svg viewBox="0 0 56 40" className="absolute -bottom-6 -right-9 w-[4.5rem] h-14 rotate-6">
        <Draw d="M11 5 H45 C46 5 47 6 47 7 V29 H9 V7 C9 6 10 5 11 5 Z" delay={2.9} duration={0.5} />
        <Draw d="M3 33 H53 L50 37 H6 Z" delay={3.3} duration={0.3} />
        <Draw d="M22 12 L17 17 L22 22" delay={3.6} duration={0.2} />
        <Draw d="M34 12 L39 17 L34 22" delay={3.8} duration={0.2} />
        <Draw d="M30 11 L26 23" delay={4} duration={0.15} />
      </svg>

      {/* Two beamed notes, bottom left, for the DJing. */}
      <svg viewBox="0 0 48 48" className="absolute -bottom-6 -left-7 w-14 h-14 rotate-[-8deg]">
        <Draw d="M15 36 V10 L39 5 V31" delay={1.9} duration={0.7} />
        <Draw d="M15 13 L39 8" delay={2.4} duration={0.3} />
        <Draw d="M15 36 C15 40 7 42 6 38 C5 34 13 32 15 36 Z" delay={2.6} duration={0.4} />
        <Draw d="M39 31 C39 35 31 37 30 33 C29 29 37 27 39 31 Z" delay={2.8} duration={0.4} />
      </svg>

      {/* Squiggle under the photo. */}
      <svg viewBox="0 0 140 20" className="absolute -bottom-7 left-[22%] w-[56%] h-5" preserveAspectRatio="none">
        <Draw d="M3 11 C18 2 28 19 44 10 S70 2 86 10 S113 19 137 8" delay={1.1} duration={0.9} />
      </svg>
    </div>
  );
}
