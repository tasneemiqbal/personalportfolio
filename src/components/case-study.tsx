import { createContext, useContext } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";

export const BARLOW_CONDENSED: React.CSSProperties = { fontFamily: "'Barlow Condensed', sans-serif" };
export const MONO: React.CSSProperties = { fontFamily: "'DM Mono', monospace" };

/** Shared shell for the case study pages: hero, sections, and the footer nav. */

/**
 * A quieter type scale a page can opt into by wrapping itself in
 * <Compact>. The default sizes were set for long-form reading; a short case
 * study set at those sizes shouts, so each size below steps down one notch
 * rather than shrinking everything by one ratio. Images, galleries and
 * embeds also centre on the page, so a figure narrower than the page no
 * longer leaves a wide empty gutter on its right.
 */
const CompactContext = createContext(false);
export function Compact({ children }: { children: React.ReactNode }) {
  return <CompactContext.Provider value={true}>{children}</CompactContext.Provider>;
}
const useCompact = () => useContext(CompactContext);

export function CaseStudyHero({
  kicker,
  title,
  lede,
  meta,
  links,
}: {
  kicker: string;
  title: string;
  lede: string;
  meta: [string, string][];
  links: { label: string; href: string }[];
}) {
  const compact = useCompact();
  return (
    <header className="px-5 sm:px-8 pt-28 sm:pt-32 pb-16">
      <Link
        to="/"
        className="text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-foreground transition-colors"
        style={MONO}
      >
        ← Back to the work
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      >
        <p className="text-xs uppercase tracking-[0.3em] text-brand mt-12 mb-5" style={MONO}>
          {kicker}
        </p>
        <h1
          className={`${compact ? "text-[clamp(48px,7.5vw,104px)] mb-6 font-normal" : "text-[clamp(56px,11vw,150px)] mb-8 font-bold"} uppercase leading-[0.9] tracking-tight`}
          style={BARLOW_CONDENSED}
        >
          {title}
        </h1>
        <p
          className={`${compact ? "text-lg sm:text-xl max-w-2xl mb-12" : "text-xl sm:text-2xl max-w-3xl mb-14"} leading-snug text-foreground`}
          style={{ fontWeight: 300 }}
        >
          {lede}
        </p>
      </motion.div>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border border-y border-border">
        {meta.map(([label, value]) => (
          <div key={label} className="bg-background py-5 px-4 sm:px-5">
            <dt className="text-xs uppercase tracking-[0.2em] text-foreground/80 mb-2" style={MONO}>
              {label}
            </dt>
            <dd className="text-sm text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      {links.length > 0 && (
        <div className="flex flex-wrap gap-x-8 gap-y-4 mt-10">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-[0.2em] text-brand hover:text-foreground transition-colors border-b border-brand/40 pb-1"
              style={MONO}
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

// No eyebrow. A tracked uppercase label above every section is the scaffolding
// PRODUCT.md names as the thing not to be, and these headings are already
// written as claims ("The stories were good. Getting to them wasn't."). Left
// alone they carry the hierarchy themselves. The one kicker in CaseStudyHero
// stays: once per page, naming what the page is, is a system rather than a tic.
export function Section({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  const compact = useCompact();
  return (
    <section className={`px-5 sm:px-8 ${compact ? "py-12" : "py-16"} border-t border-border`}>
      <h2
        className={`${compact ? "text-[clamp(26px,3.4vw,40px)] mb-6" : "text-[clamp(30px,5vw,58px)] mb-8"} font-bold uppercase leading-[0.95] tracking-tight max-w-4xl text-balance`}
        style={BARLOW_CONDENSED}
      >
        {heading}
      </h2>
      {children}
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  const compact = useCompact();
  return (
    <p
      className={`${compact ? "text-[15px] sm:text-base max-w-2xl mb-4" : "text-base sm:text-lg max-w-3xl mb-5"} text-foreground leading-relaxed`}
      style={{ fontWeight: 300 }}
    >
      {children}
    </p>
  );
}

export function CardGrid({ items }: { items: { title: string; text: string }[] }) {
  const compact = useCompact();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border mt-8">
      {items.map((c) => (
        <div key={c.title} className="bg-background p-6 min-h-[128px]">
          <h3
            className={`${compact ? "text-lg" : "text-xl"} font-bold uppercase tracking-tight leading-none mb-3`}
            style={BARLOW_CONDENSED}
          >
            {c.title}
          </h3>
          <p className="text-sm text-foreground leading-relaxed" style={{ fontWeight: 300 }}>
            {c.text}
          </p>
        </div>
      ))}
    </div>
  );
}

export function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  const compact = useCompact();
  return (
    <div className="border-l-2 border-foreground pl-6 sm:pl-8 py-2 my-8 max-w-3xl">
      <p className="text-xs uppercase tracking-[0.3em] text-foreground/80 mb-3" style={MONO}>
        {label}
      </p>
      <p
        className={`${compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"} text-foreground leading-relaxed`}
        style={{ fontWeight: 300 }}
      >
        {children}
      </p>
    </div>
  );
}

export function Stats({ items }: { items: { figure: string; label: string }[] }) {
  const compact = useCompact();
  // Three figures get three columns; two columns would leave an empty
  // hairline cell beside the third. A third column is narrower, so its
  // figures step down a size and never wrap: "2 languages" should read as
  // one figure, not two lines.
  const three = items.length === 3;
  const size = three
    ? "text-[clamp(30px,3.4vw,44px)] whitespace-nowrap"
    : compact
      ? "text-[clamp(36px,4.6vw,56px)]"
      : "text-[clamp(44px,7vw,76px)]";
  return (
    <div
      className={`grid grid-cols-1 ${three ? "sm:grid-cols-3 max-w-4xl" : "sm:grid-cols-2 max-w-2xl"} gap-px bg-border border border-border my-8`}
    >
      {items.map((s) => (
        <div key={s.label} className={`bg-background ${three ? "p-6 sm:p-7" : "p-8"}`}>
          <div
            className={`${size} font-bold uppercase leading-none tracking-tight mb-3 text-brand`}
            style={BARLOW_CONDENSED}
          >
            {s.figure}
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-foreground/80" style={MONO}>
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Both case studies argue by putting the old way next to the new one, so the
 * table is shared rather than inlined twice. The first column is the label and
 * the last is the outcome; anything between them is the state being replaced,
 * which is why the middle columns sit at a lower contrast than the last.
 */
export function ComparisonTable({
  headings,
  rows,
  highlight,
  numeric = false,
}: {
  headings: string[];
  rows: string[][];
  // First cell of the one row to mark as the choice, in --brand.
  highlight?: string;
  // A table of short figures: drop the minimum width and tighten the cells so
  // every column, the result column above all, fits on a phone unscrolled.
  numeric?: boolean;
}) {
  const pad = numeric ? "px-2 py-3 sm:p-4" : "p-4";
  return (
    <div className="overflow-x-auto border border-border mt-8">
      <table className={`w-full ${numeric ? "" : "min-w-[720px]"} border-collapse text-left`}>
        <thead>
          <tr className="border-b border-border">
            {headings.map((h) => (
              <th
                key={h}
                className={`${pad} ${numeric ? "text-[9px] sm:text-xs tracking-[0.08em] sm:tracking-[0.2em]" : "text-xs tracking-[0.2em]"} uppercase text-foreground/80 font-normal align-bottom`}
                style={MONO}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells) => {
            const picked = cells[0] === highlight;
            return (
            <tr
              key={cells[0]}
              className={`border-b border-border last:border-none align-top ${picked ? "bg-brand/10" : ""}`}
            >
              {cells.map((cell, i) => {
                if (i === 0) {
                  return (
                    <td
                      key={i}
                      className={`${pad} ${numeric ? "text-xs sm:text-sm sm:whitespace-nowrap" : "text-sm whitespace-nowrap"} ${picked ? "text-brand font-medium" : "text-foreground"}`}
                    >
                      {cell}
                    </td>
                  );
                }
                const last = i === cells.length - 1;
                return (
                  <td
                    key={i}
                    className={`${pad} ${numeric ? "text-xs sm:text-sm" : "text-sm"} ${picked ? "text-brand" : last ? "text-foreground" : "text-foreground/80"}`}
                    style={{ fontWeight: picked ? 500 : 300 }}
                  >
                    {cell}
                  </td>
                );
              })}
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function Gallery({ columns = 2, children }: { columns?: 2 | 3; children: React.ReactNode }) {
  const compact = useCompact();
  // Written out rather than interpolated so Tailwind's scanner sees both classes.
  const cols = columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <div
      className={`grid grid-cols-1 ${cols} gap-8 max-w-5xl ${compact ? "mx-auto my-8" : ""} [&>figure]:max-w-none [&>figure]:my-0`}
    >
      {children}
    </div>
  );
}

/**
 * Third-party embed, sized by aspect ratio rather than the fixed width and
 * height an embed provider hands you, so it survives a phone. Everything else
 * on this site is self-contained; this is the one component that depends on
 * another origin being up, which is why the screens it sits with are also
 * shown as static figures.
 */
export function Embed({ src, title, caption }: { src: string; title: string; caption: string }) {
  const compact = useCompact();
  return (
    <figure className={`my-6 max-w-2xl ${compact ? "mx-auto" : ""}`}>
      <div className="overflow-hidden bg-muted border border-border" style={{ borderRadius: "2px" }}>
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allowFullScreen
          className="w-full block"
          style={{ aspectRatio: "16 / 9", border: 0 }}
        />
      </div>
      <figcaption className="text-xs uppercase tracking-[0.2em] text-foreground/80 mt-3" style={MONO}>
        {caption}
      </figcaption>
    </figure>
  );
}

/**
 * A video with its own controls and sound, for a product ad or demo the
 * reader chooses to play. Nothing autoplays here: sound that starts on its
 * own is the fastest way to lose a reader. The poster is what shows until
 * they press play.
 */
export function Video({ src, poster, caption }: { src: string; poster: string; caption: string }) {
  const compact = useCompact();
  return (
    <figure className={`my-8 max-w-3xl ${compact ? "mx-auto" : ""}`}>
      <div className="overflow-hidden bg-black border border-border" style={{ borderRadius: "2px" }}>
        <video src={src} poster={poster} controls playsInline preload="none" className="block w-full h-auto" />
      </div>
      <figcaption className="text-xs uppercase tracking-[0.2em] text-foreground/80 mt-3" style={MONO}>
        {caption}
      </figcaption>
    </figure>
  );
}

export function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const compact = useCompact();
  return (
    <figure className={`my-6 max-w-2xl ${compact ? "mx-auto" : ""}`}>
      <div className="overflow-hidden bg-muted border border-border" style={{ borderRadius: "2px" }}>
        <img src={src} alt={alt} loading="lazy" className="w-full h-auto" />
      </div>
      <figcaption className="text-xs uppercase tracking-[0.2em] text-foreground/80 mt-3" style={MONO}>
        {caption}
      </figcaption>
    </figure>
  );
}

/**
 * App screens shown inside a phone. The rounded bezel is the one exception to
 * --radius: 0 on this site, because it is drawing an object, not a surface.
 * Sizes are percentages of the phone's own width so the bezel, the corners
 * and the island stay in proportion at every column width.
 */
export function PhoneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative bg-[#0b0b0b] p-[3.5%] rounded-[14%/6.5%] shadow-[0_0_0_1px_rgba(0,0,0,0.12)]">
      <div className="relative overflow-hidden rounded-[11%/5.1%] bg-black">
        {children}
        <span aria-hidden className="absolute left-1/2 top-[1.4%] -translate-x-1/2 w-[30%] h-[3.2%] rounded-full bg-black" />
      </div>
    </div>
  );
}

export function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <PhoneShell>
      <img src={src} alt={alt} loading="lazy" className="block w-full h-auto" />
    </PhoneShell>
  );
}

/**
 * The hosted prototype, live and clickable. Below 760px wide it draws its own
 * phone and puts its demo controls in a button underneath, so the frame is
 * sized to that layout rather than wrapped in a second bezel. Pass the URL
 * with ?embed and the prototype drops its own page background, so the phone
 * and its button sit straight on the cream with no box around them. The screens
 * around it are static figures, so the page still reads if the other origin
 * is down.
 */
export function LivePrototype({ src, title, caption }: { src: string; title: string; caption: string }) {
  return (
    <figure className="my-10 mx-auto w-full max-w-[360px]">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        className="block w-full bg-transparent"
        style={{ aspectRatio: "360 / 780", border: 0, colorScheme: "normal" }}
      />
      <figcaption className="text-xs uppercase tracking-[0.2em] text-foreground/80 mt-4 leading-relaxed" style={MONO}>
        {caption}
      </figcaption>
    </figure>
  );
}

/**
 * Phones in flow order, centred on the page. Each phone keeps one width
 * whether there are two of them or four, so a short row sits in the middle
 * instead of hugging the left edge with empty space beside it. Four across
 * on desktop, two on a phone.
 */
export function Frames({ items }: { items: { src: string; alt: string; caption: string }[] }) {
  return (
    <div className="flex flex-wrap justify-center gap-x-5 sm:gap-x-8 gap-y-10 max-w-5xl mx-auto my-10">
      {items.map((f) => (
        <figure key={f.caption} className="w-[calc(50%-10px)] sm:w-[calc(50%-16px)] md:w-[220px]">
          <Phone src={f.src} alt={f.alt} />
          <figcaption className="text-xs uppercase tracking-[0.2em] text-foreground/80 mt-4 leading-relaxed text-center" style={MONO}>
            {f.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function CaseStudyFoot({
  text,
  nextLabel,
  nextTo,
}: {
  text?: string;
  nextLabel: string;
  nextTo: string;
}) {
  return (
    <section className="px-5 sm:px-8 py-16 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
      {text && (
        <p className="text-base text-foreground max-w-md" style={{ fontWeight: 300 }}>
          {text}
        </p>
      )}
      {/* ml-auto so a foot with no text keeps its nav in the same place as one with text. */}
      <div className="flex flex-wrap gap-x-8 gap-y-4 sm:ml-auto">
        <Link
          to="/"
          className="text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-foreground transition-colors"
          style={MONO}
        >
          ← Back to the work
        </Link>
        <Link
          to={nextTo}
          className="text-xs uppercase tracking-[0.2em] text-brand hover:text-foreground transition-colors border-b border-brand/40 pb-1"
          style={MONO}
        >
          {nextLabel} →
        </Link>
      </div>
    </section>
  );
}
