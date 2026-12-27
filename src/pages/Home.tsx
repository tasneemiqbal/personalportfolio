import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";

import schedaddleWalkthrough from "../assets/schedaddle-walkthrough.mp4";
import schedaddlePoster from "../assets/schedaddle-walkthrough-poster.jpg";
// A recording of the live site, not the redesign mockup: the homepage, the
// Categories panel, then a category page, as a visitor would move through it.
import digWalkthrough from "../assets/dig-walkthrough.mp4";
import digPoster from "../assets/dig-walkthrough-poster.jpg";
import { TogetherPhone } from "../components/together-phone";
import scoutWalkthrough from "../assets/used-car-scout/walkthrough.mp4";
import scoutPoster from "../assets/used-car-scout/walkthrough-poster.jpg";

const BARLOW_CONDENSED: React.CSSProperties = { fontFamily: "'Barlow Condensed', sans-serif" };
const MONO: React.CSSProperties = { fontFamily: "'DM Mono', monospace" };

// Optical alignment for the stacked name, measured rather than eyeballed. In
// Barlow Condensed 700 the ink of "I" starts 0.044em into its advance width
// while "T" starts at 0.024em, so IQBAL would otherwise sit 0.020em right of
// TASNEEM. Pulling it back by exactly that difference squares the left edge,
// and being em-based it holds at every size the clamp produces.
const IQBAL_OPTICAL: React.CSSProperties = { ...BARLOW_CONDENSED, marginLeft: "-0.02em" };

// The line under each project is the outcome, not "Case study · 2026". A
// recruiter deciding in under a minute never opens the case study; whatever
// the card fails to say does not get said. Every one of these is a claim the
// case study actually substantiates. The tags are each page's own kicker and
// year, so the card and the page never disagree about what the work was.
//
// Each panel takes a pale tint from its own product (DIG's apricot,
// Schedaddle's green cells, Scout's coral) so the grid reads as four
// different things before a word of it is read. The tints stay this pale so
// the ink footer is still the only saturated field on the page.
type Project = {
  title: string;
  outcome: string;
  tags: string[];
  tint: string;
  to: string;
  image?: string;
  imageAlt?: string;
  phone?: boolean;
  // A silent looping walkthrough in place of a still. Shown as its poster
  // frame for anyone who has asked for reduced motion.
  video?: { src: string; poster: string };
};

const projects: Project[] = [
  {
    title: "Lovable SheBuilds - Used Car Scout",
    outcome: "A used-car checker, built solo in 30 hours",
    tags: ["2026"],
    tint: "#F2DDD8",
    video: { src: scoutWalkthrough, poster: scoutPoster },
    imageAlt: "A walkthrough of Used Car Scout: the home page, Scout's report on a Nissan Altima, and Ask Scout",
    to: "/work/used-car-scout",
  },
  {
    title: "BeReal - Real Together",
    outcome: "A BeReal feature with zero new notifications",
    tags: ["Feature concept", "2026"],
    tint: "#E4E0EC",
    // The one card that moves: the feature is two posts becoming one, and a
    // still frame can only show the after.
    phone: true,
    to: "/work/real-together",
  },
  {
    title: "Schedaddle",
    outcome: "A scheduling app, from 18 interviews to a live app",
    tags: ["Launched", "2026"],
    tint: "#DCEBDF",
    video: { src: schedaddleWalkthrough, poster: schedaddlePoster },
    imageAlt: "Filling in the Schedaddle home page: naming an event, then dragging across the week to mark free times",
    to: "/work/schedaddle",
  },
  {
    title: "Beach Media - DIG Magazine",
    outcome: "Category nav from two levels to one",
    tags: ["Web redesign", "2026"],
    tint: "#F3DFC4",
    video: { src: digWalkthrough, poster: digPoster },
    imageAlt: "Moving through the DIG Magazine site: the homepage, the Categories panel, then the Fashion page",
    to: "/work/dig",
  },
];

const EASE = [0.23, 1, 0.32, 1] as const;

function LoopVideo({ src, poster, label }: { src: string; poster: string; label?: string }) {
  const reduced = useReducedMotion();
  return (
    <video
      src={src}
      poster={poster}
      autoPlay={!reduced}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className="block max-w-full max-h-full w-auto h-auto shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_12px_32px_-12px_rgba(0,0,0,0.25)]"
      style={{ borderRadius: "4px" }}
    />
  );
}

function ProjectCard({ project }: { project: Project }) {
  // The whole screenshot always shows: it is fitted inside the panel with a
  // margin on every side rather than cropped to fill it. Hover lifts it
  // slightly out of the panel.
  const lift = "transition-transform duration-500 ease-out group-hover:-translate-y-[2%]";
  return (
    <Link
      to={project.to}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      <div
        className="relative overflow-hidden aspect-[4/3] mb-5"
        style={{ borderRadius: "2px", backgroundColor: project.tint }}
      >
        <div className="absolute inset-[7%] flex items-center justify-center">
          {project.phone ? (
            <div className={`w-[33%] ${lift}`}>
              <TogetherPhone />
            </div>
          ) : project.video ? (
            <div className={`max-w-full max-h-full flex ${lift}`}>
              <LoopVideo src={project.video.src} poster={project.video.poster} label={project.imageAlt} />
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              className={`block max-w-full max-h-full w-auto h-auto shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_12px_32px_-12px_rgba(0,0,0,0.25)] ${lift}`}
              style={{ borderRadius: "4px" }}
            />
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h3
          className="text-[clamp(24px,3vw,36px)] font-bold uppercase leading-none tracking-tight transition-colors group-hover:text-brand"
          style={BARLOW_CONDENSED}
        >
          {project.title}
        </h3>
        <ul className="flex gap-1.5">
          {project.tags.map((t) => (
            <li
              key={t}
              className="text-[10px] uppercase tracking-[0.15em] text-foreground/80 border border-foreground/25 px-1.5 py-0.5"
              style={MONO}
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-sm text-foreground/80 mt-2" style={{ fontWeight: 300 }}>
        {project.outcome}
      </p>
    </Link>
  );
}

export function Home() {
  const reduced = useReducedMotion();

  // The name arrives as two masked lines rather than a fade, because the two
  // lines are the one place on the site where type is the entire composition.
  const line = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { y: "110%" },
          animate: { y: 0 },
          transition: { duration: 0.9, ease: EASE, delay },
        };


  return (
    <>
      {/* HERO */}
      <section className="px-5 sm:px-8 pt-32 sm:pt-40 pb-16 sm:pb-24">
        <h1 className="sr-only">Tasneem Iqbal</h1>

        {/* Uppercase has no descenders, so the mask can sit flush to the
            baseline without clipping anything. */}
        <div aria-hidden className="overflow-hidden">
          <motion.div
            className="text-[clamp(64px,14vw,180px)] font-bold uppercase leading-[0.9] tracking-tight"
            style={BARLOW_CONDENSED}
            {...line(0.05)}
          >
            Tasneem
          </motion.div>
        </div>
        <div aria-hidden className="overflow-hidden">
          <motion.div
            className="text-[clamp(64px,14vw,180px)] font-bold uppercase leading-[0.9] tracking-tight text-brand-soft"
            style={IQBAL_OPTICAL}
            {...line(0.13)}
          >
            Iqbal
          </motion.div>
        </div>

        <p className="text-xs uppercase tracking-[0.25em] text-foreground/80 mt-8" style={MONO}>
          Product Manager
        </p>
      </section>

      {/* WORK, with no "Work" label. Project cards under a rule are legible as
          work without being told, and the label was the same tracked-eyebrow
          scaffolding that came off every other section. */}
      <section className="px-5 sm:px-8 py-20 sm:py-24 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
