import { motion } from "motion/react";
import { Link } from "react-router";

import portrait from "../assets/portfolio-pic-1.jpg";
import { PortraitDoodles } from "../components/doodles";

const BARLOW_CONDENSED: React.CSSProperties = { fontFamily: "'Barlow Condensed', sans-serif" };
const BARLOW: React.CSSProperties = { fontFamily: "'Barlow', sans-serif" };
const MONO: React.CSSProperties = { fontFamily: "'DM Mono', monospace" };

const stagger = {
  container: {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  },
  item: {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } },
  },
};

// Each principle names the case study that proves it, so the About page is a
// summary of the evidence rather than a list of adjectives. A hiring manager
// who reads only this page still gets the argument. Each panel wears the same
// tint as that project's card on the home page, so the two pages connect.
const principles = [
  {
    title: "Cut scope to ship",
    text: "Used Car Scout, accounts and Carfax-style history cut to ship in 30 hours.",
    to: "/work/used-car-scout",
    project: "Used Car Scout",
    tint: "#F2DDD8",
  },
  {
    title: "Talk to users before building",
    text: "Schedaddle's 18 interviews, which cut the chat feature we planned to build.",
    to: "/work/schedaddle",
    project: "Schedaddle",
    tint: "#DCEBDF",
  },
  {
    title: "Test before you argue",
    text: "Real Together's focus group overturning my assumptions.",
    to: "/work/real-together",
    project: "Real Together",
    tint: "#E4E0EC",
  },
  {
    title: "Ship to real people",
    text: "DIG and the Beach Media sites, with editors who depend on them.",
    to: "/work/dig",
    project: "DIG Magazine",
    tint: "#F3DFC4",
  },
];

// Her wording, character for character, most recent first.
const experience = [
  { role: "Product Manager @ Develop For Good", when: "2026-present" },
  { role: "Product Lead, Schedaddle", when: "2026" },
  { role: "Product Management Extern @ BeReal", when: "2026" },
  { role: "Product Manager, Lovable SheBuilds", when: "2026" },
  { role: "Technical Product Management Intern @ Beach Media", when: "2025-2026" },
];

const skills = [
  [
    "Product",
    [
      "User Interviews",
      "Product Specs / PRDs",
      "Wireframing",
      "Information Architecture",
      "Competitive Analysis",
      "MVP Scoping",
    ],
  ],
  ["Programming", ["Python", "SQL", "JavaScript", "TypeScript", "C++", "Kotlin", "HTML", "CSS"]],
  [
    "Tools",
    [
      "Figma",
      "Claude Code",
      "Codex",
      "Cursor",
      "Git",
      "Replit",
      "Vercel",
      "Lovable",
      "Claude Design",
      "Visual Studio Code",
      "GitHub",
      "Microsoft Excel",
      "Jira",
      "Miro",
      "FigJam",
      "Confluence",
    ],
  ],
] as const;

// Matches the inline body link in Dig.tsx. --brand is 6.06:1 on the cream and
// is the tone theme.css designates for small text and links, so the underline
// is a hairline at 40% rather than the full weight.
function PubLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-brand border-b border-brand/40 hover:border-brand transition-colors"
    >
      {children}
    </a>
  );
}

export function About() {
  return (
    <main className="pt-28 sm:pt-32 pb-24" style={BARLOW}>
      <div className="px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16"
        >
          <h1
            className="text-[clamp(56px,10vw,130px)] font-bold uppercase leading-none tracking-tight text-brand-soft"
            style={BARLOW_CONDENSED}
          >
            About
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
            className="md:col-span-4"
          >
            {/* The doodles sit outside the photo's clipping box so they can
                spill over its edges, which is what makes them look drawn on. */}
            <div className="relative max-w-xs md:max-w-none">
              <div className="overflow-hidden bg-muted" style={{ borderRadius: "2px" }}>
                <img
                  src={portrait}
                  alt="Tasneem Iqbal"
                  className="w-full aspect-[3/4] object-cover object-top"
                />
              </div>
              <PortraitDoodles />
            </div>
          </motion.div>

          {/* Intro */}
          <motion.div
            className="md:col-span-7 md:col-start-6"
            variants={stagger.container}
            initial="hidden"
            animate="show"
          >
            <motion.p
              variants={stagger.item}
              className="text-2xl leading-snug text-foreground mb-6"
              style={{ fontWeight: 300 }}
            >
              Hi! I'm Tasneem
            </motion.p>

            <div className="space-y-5 text-base text-foreground leading-relaxed">
              <motion.p variants={stagger.item} style={{ fontWeight: 300 }}>
                I'm a Product Manager at Develop For Good, leading three engineers and three designers
                through a website migration. I also led product on{" "}
                <PubLink href="https://schedaddle-smoky.vercel.app/">Schedaddle</PubLink>, a scheduling app
                that's now live. Before that I was a Product Management Extern at BeReal and a Technical Product
                Management Intern @ Beach Media, where I owned the three sites behind{" "}
                <PubLink href="https://lbcurrent.com/">Long Beach Current</PubLink>,{" "}
                <PubLink href="https://www.digmaglb.com/">DIG Magazine</PubLink>, and{" "}
                <PubLink href="https://www.enyelb.com/">ENYE</PubLink>: figuring out what was slowing
                editors down, deciding what was worth building, then building it. I specialize in
                shipping with very small teams and zero to one specs.
              </motion.p>

              {/* The lowercase i in "why am i building this" is hers and deliberate.
                  It is the one place her voice breaks the site's formality. */}
              <motion.p variants={stagger.item} style={{ fontWeight: 300 }}>
                I grew up fixing hardware for people. Fixing turned into coding, and coding kept
                running into the same question. Why am i building this, who is it for, what is it
                going to do. That question turned out to be the job. I work best at the intersection
                of people and technology, where what gets built is my call to make.
              </motion.p>

              <motion.p variants={stagger.item} style={{ fontWeight: 300 }}>
                On the side I also DJ! Building my personal radio station right now, stay tuned for
                the drop. You see it here first folks!
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>

      <section className="px-5 sm:px-8 mt-24 pt-16 border-t border-border">
        <h2
          className="text-[clamp(30px,5vw,58px)] font-bold uppercase leading-[0.95] tracking-tight mb-10"
          style={BARLOW_CONDENSED}
        >
          How I work
        </h2>
        {/* All four in view at once, never a scroll strip: the reader this
            page is for will not swipe to find the fourth one. Four across on
            desktop, two by two on a phone. */}
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
          {principles.map((p) => (
            <li key={p.title}>
              <Link
                to={p.to}
                className="group flex flex-col h-full p-4 sm:p-7 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                style={{ backgroundColor: p.tint, borderRadius: "2px" }}
              >
                <span
                  className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-foreground/80 mb-8 sm:mb-14"
                  style={MONO}
                >
                  {p.project}
                </span>
                <h3
                  className="mt-auto text-[clamp(22px,2.6vw,38px)] font-bold uppercase leading-[0.95] tracking-tight mb-3"
                  style={BARLOW_CONDENSED}
                >
                  {p.title}
                </h3>
                <p className="text-sm sm:text-base text-foreground leading-snug mb-4" style={{ fontWeight: 300 }}>
                  {p.text}
                </p>
                <span
                  className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-brand transition-transform duration-300 group-hover:translate-x-1"
                  style={MONO}
                >
                  Read →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-5 sm:px-8 mt-24 pt-16 border-t border-border">
        <h2
          className="text-[clamp(30px,5vw,58px)] font-bold uppercase leading-[0.95] tracking-tight mb-10"
          style={BARLOW_CONDENSED}
        >
          Experience
        </h2>
        <ul className="border-t border-border max-w-3xl">
          {experience.map((e) => (
            <li
              key={e.role}
              className="py-5 border-b border-border flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"
            >
              <span className="text-lg sm:text-xl text-foreground" style={{ fontWeight: 300 }}>
                {e.role}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-foreground/80" style={MONO}>
                {e.when}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* SKILLS, unlabelled on purpose. Rows headed PRODUCT, PROGRAMMING and
          TOOLS do not need a fourth label above them saying skills and tools.
          One row per category with the items wrapping as tags, because three
          columns of ruled rows went lopsided: Tools ran sixteen rows deep
          while the other two stopped at six. The tags are the same ones the
          home page cards use, so the two pages share one vocabulary. */}
      <section className="px-5 sm:px-8 mt-24 border-t border-border">
        {skills.map(([category, items]) => (
          <div
            key={category}
            className="grid grid-cols-1 md:grid-cols-12 gap-x-16 gap-y-4 py-10 border-b border-border"
          >
            <h3
              className="md:col-span-4 text-2xl font-bold uppercase leading-none tracking-tight"
              style={BARLOW_CONDENSED}
            >
              {category}
            </h3>
            <ul className="md:col-span-8 flex flex-wrap gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="text-xs uppercase tracking-[0.12em] text-foreground border border-foreground/25 px-2.5 py-1.5"
                  style={MONO}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

    </main>
  );
}
