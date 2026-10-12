import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";

import { PhoneShell } from "./case-study";

import samBack from "../assets/real-together/sam-back.jpg";
import samFront from "../assets/real-together/sam-front.jpg";
import mayaBack from "../assets/real-together/maya-back.jpg";
import mayaFront from "../assets/real-together/maya-front.jpg";

const EASE = [0.23, 1, 0.32, 1] as const;
const SANS: React.CSSProperties = { fontFamily: "Inter, system-ui, -apple-system, sans-serif" };

/**
 * The feature in one loop: Sam's solo post waits on maya, maya posts, and the
 * two halves become one card labelled together. It is drawn in HTML rather
 * than crossfading two screenshots so the moment of joining is the thing that
 * moves. Every size is in cqw against the screen's own width, which keeps the
 * type in proportion whether the phone is 180px wide on a card or 360px.
 */
export function TogetherPhone() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [together, setTogether] = useState(true);

  useEffect(() => {
    if (reduced || !inView) {
      setTogether(true);
      return;
    }
    setTogether(false);
    let on = false;
    const id = setInterval(() => {
      on = !on;
      setTogether(on);
    }, 2600);
    return () => clearInterval(id);
  }, [reduced, inView]);

  return (
    <div ref={ref} className="w-full" aria-hidden>
      <PhoneShell>
        {/* The container is a wrapper because cqw on the container's own
            padding would resolve against the viewport, not the screen. */}
        <div style={{ aspectRatio: "390 / 844", containerType: "inline-size" }}>
        <div
          className="relative h-full text-white bg-[#0b0b0b] flex flex-col"
          style={{ ...SANS, padding: "13cqw 4.5cqw 0" }}
        >
          <div className="flex items-baseline justify-between mb-[5cqw]">
            <span className="font-bold tracking-tight" style={{ fontSize: "5.8cqw" }}>
              BeReal.
            </span>
            <span className="text-white/50" style={{ fontSize: "3.4cqw" }}>
              friends
            </span>
          </div>

          <div className="flex items-center gap-[2.5cqw] mb-[3.5cqw]">
            <span className="flex">
              <span className="block rounded-full bg-[#3a3a3a]" style={{ width: "7.5cqw", height: "7.5cqw" }} />
              <AnimatePresence>
                {together && (
                  <motion.span
                    initial={{ scale: 0, marginLeft: 0 }}
                    animate={{ scale: 1, marginLeft: "-1.5cqw" }}
                    exit={{ scale: 0, marginLeft: 0 }}
                    className="block rounded-full bg-[#555] border-2 border-[#0b0b0b]"
                    style={{ width: "7.5cqw", height: "7.5cqw" }}
                  />
                )}
              </AnimatePresence>
            </span>
            <span className="flex-1 leading-tight">
              <span className="block font-semibold" style={{ fontSize: "3.9cqw" }}>
                {together ? "you and maya" : "you"}
              </span>
              <span className="block text-white/50" style={{ fontSize: "3cqw" }}>
                on time
              </span>
            </span>
            <AnimatePresence>
              {together && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.4, ease: EASE, delay: 0.35 }}
                  className="bg-white text-black font-semibold rounded-full"
                  style={{ fontSize: "3.3cqw", padding: "1.5cqw 3cqw" }}
                >
                  together
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-[1.5cqw] overflow-hidden" style={{ height: "112cqw" }}>
            <Half back={samBack} front={samFront} label="you" />
            <AnimatePresence mode="popLayout">
              {together && (
                <motion.div
                  key="maya"
                  layout
                  initial={{ opacity: 0, x: "60%" }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: "60%" }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="flex-1 min-w-0 flex"
                >
                  <Half back={mayaBack} front={mayaFront} label="maya" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative mt-[4cqw]" style={{ height: "14cqw" }}>
            <AnimatePresence mode="wait" initial={false}>
              {together ? (
                <motion.div
                  key="t"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="font-semibold"
                  style={{ fontSize: "4.6cqw" }}
                >
                  you were together
                </motion.div>
              ) : (
                <motion.div
                  key="w"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-[2cqw] bg-white/[0.07] rounded-[2.5cqw] text-white/70"
                  style={{ fontSize: "3.3cqw", padding: "2.8cqw 3.5cqw" }}
                >
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="block rounded-full bg-white/70"
                    style={{ width: "1.6cqw", height: "1.6cqw" }}
                  />
                  waiting on maya
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        </div>
      </PhoneShell>
    </div>
  );
}

function Half({ back, front, label }: { back: string; front: string; label: string }) {
  return (
    <motion.div
      layout
      transition={{ duration: 0.6, ease: EASE }}
      className="relative flex-1 min-w-0 overflow-hidden bg-[#1a1a1a]"
      style={{ borderRadius: "3cqw" }}
    >
      <img src={back} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <span
        className="absolute overflow-hidden border-2 border-black bg-[#222]"
        style={{ left: "3cqw", top: "3cqw", width: "16cqw", height: "21cqw", borderRadius: "2.4cqw" }}
      >
        <img src={front} alt="" className="w-full h-full object-cover" />
      </span>
      <span className="absolute text-white/80" style={{ left: "3cqw", bottom: "2.4cqw", fontSize: "3cqw", textShadow: "0 1px 2px #0008" }}>
        {label}
      </span>
    </motion.div>
  );
}
