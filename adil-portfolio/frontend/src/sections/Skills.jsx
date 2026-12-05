import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Globe,
  Terminal,
  Database,
  Layers,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
];

const categories = [
  { icon: Globe, title: "Frontend", text: "HTML, CSS, JavaScript, React" },
  { icon: Terminal, title: "Backend", text: "Node.js, Express.js" },
  { icon: Database, title: "Database", text: "MongoDB" },
  { icon: Layers, title: "Development", text: "Full-Stack Application Development" },
];

/* =========================================
   REVEAL WRAPPER
========================================= */

function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 36 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={
        reduce ? { duration: 0.01 } : { duration: 0.9, delay, ease: EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   INFINITE MARQUEE ROW
========================================= */

function MarqueeRow({ reverse = false, outline = false }) {
  // repeat the list so one group is always wider than the screen
  const items = [...skills, ...skills];

  const group = (
    <div className="ps-group">
      {items.map((skill, i) => (
        <span
          key={`${skill}-${i}`}
          className={`ps-pill border font-heading font-medium tracking-tight ${
            outline
              ? "border-white/10 bg-transparent text-ink-soft"
              : "border-white/10 bg-white/[0.04] text-ink"
          }`}
        >
          <span className="ps-dot bg-accent shadow-[0_0_10px_var(--accent)]" />
          {skill}
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee">
      <div
        className={`flex w-max hover:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {group}
        {group}
      </div>
    </div>
  );
}

/* =========================================
   SKILL ROW
========================================= */

function SkillRow({ skill, index }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={
        reduce
          ? { duration: 0.01 }
          : { duration: 0.7, delay: (index % 2) * 0.1, ease: EASE }
      }
      className="ps-row group"
    >
      {/* hover fill */}
      <span className="absolute inset-0 translate-y-full bg-accent/[0.08] transition-transform duration-500 ease-out group-hover:translate-y-0" />

      <span className="ps-num relative z-10 shrink-0 font-mono text-ink-mute transition-colors duration-300 group-hover:text-accent">
        {String(index + 1).padStart(2, "0")}
      </span>

      <span className="ps-label relative z-10 flex-1 font-heading font-medium tracking-tight text-ink transition-transform duration-500 ease-out group-hover:translate-x-2">
        {skill}
      </span>

      <span className="ps-arrow relative z-10 border border-white/10 text-ink-mute transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-[#08090B]">
        <ArrowUpRight />
      </span>
    </motion.div>
  );
}

/* =========================================
   CATEGORY CARD
   2 x 2 on phones and tablets, 4 across on laptops.
========================================= */

function CategoryCard({ icon: Icon, title, text, index }) {
  const reduce = useReducedMotion();

  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;

    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 50 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={
        reduce
          ? { duration: 0.01 }
          : { duration: 0.9, delay: index * 0.1, ease: EASE }
      }
      className="min-w-0"
    >
      <div onPointerMove={onMove} className="ps-cat card-premium">
        <div className="ps-cat-body relative z-10">
          <span className="ps-cat-icon border border-accent/25 bg-accent/10 text-accent">
            <Icon aria-hidden="true" />
          </span>

          <div>
            <h3 className="ps-cat-title font-semibold">{title}</h3>
            <p className="ps-cat-text text-ink-mute">{text}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* =========================================
   SKILLS SECTION
========================================= */

function Skills() {
  return (
    <section
      id="skills"
      className="section ps-root border-y border-white/[0.05] bg-[#0D0F13]/60 md:backdrop-blur-[2px]"
    >
      <style>{`
        .ps-root {
          /* responsive scale (overridden per breakpoint below) */
          --ps-head-mt: 1.25rem;          /* label → heading */
          --ps-p-mt: 1rem;                /* heading → paragraph */
          --ps-marq-mt: 2.5rem;           /* header → marquee */
          --ps-rows-mt: 2.5rem;           /* marquee → skill rows */
          --ps-cats-mt: 2.5rem;           /* skill rows → category cards */
          --ps-cats-gap: 0.75rem;

          --ps-h2-max: 3.5rem;
          --ps-h2-w: 46.875rem;
          --ps-p-fs: 0.95rem;
          --ps-p-max: 34.375rem;

          /* marquee pills */
          --ps-pill-px: 1.25rem;
          --ps-pill-py: 0.625rem;
          --ps-pill-fs: 1.05rem;
          --ps-pill-gap: 0.75rem;
          --ps-marq-gap: 0.75rem;

          /* skill rows */
          --ps-row-min: 4.5rem;
          --ps-row-px: 1rem;
          --ps-row-py: 0.875rem;
          --ps-row-gap: 1rem;
          --ps-row-fs: 1.25rem;
          --ps-num-fs: 0.75rem;
          --ps-arrow: 2.25rem;
          --ps-arrow-svg: 1rem;

          /* category cards */
          --ps-cat-min: 8.5rem;
          --ps-cat-pad: 1rem;
          --ps-cat-icon: 2.5rem;
          --ps-cat-icon-svg: 1.25rem;
          --ps-cat-gap: 1.25rem;
          --ps-cat-title: 1.05rem;
          --ps-cat-text: 0.85rem;
        }

        .ps-root .container { min-width: 0; }

        /* ── Heading ── */
        .ps-h2 {
          max-width: var(--ps-h2-w);
          margin-top: var(--ps-head-mt);
          font-size: clamp(2rem, 9vw, var(--ps-h2-max));
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.06em;
        }

        .ps-intro {
          max-width: var(--ps-p-max);
          margin-top: var(--ps-p-mt);
          font-size: var(--ps-p-fs);
          line-height: 1.8;
        }

        /* ── Marquee ── */
        .ps-marq {
          display: flex;
          flex-direction: column;
          gap: var(--ps-marq-gap);
          margin-top: var(--ps-marq-mt);
        }

        /* padding-right = gap keeps the loop seamless */
        .ps-group {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          gap: var(--ps-pill-gap);
          padding-right: var(--ps-pill-gap);
        }

        .ps-pill {
          display: flex;
          align-items: center;
          gap: var(--ps-pill-gap);
          white-space: nowrap;
          border-radius: 9999px;
          padding: var(--ps-pill-py) var(--ps-pill-px);
          font-size: var(--ps-pill-fs);
        }

        .ps-dot {
          width: 0.5rem;
          height: 0.5rem;
          flex-shrink: 0;
          border-radius: 9999px;
        }

        /* ── Skill rows: 1 column → 2 columns (≥640) ── */
        .ps-rows {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          margin-top: var(--ps-rows-mt);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .ps-row {
          position: relative;
          display: flex;
          align-items: center;
          gap: var(--ps-row-gap);
          min-width: 0;
          min-height: var(--ps-row-min);
          overflow: hidden;
          padding: var(--ps-row-py) var(--ps-row-px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .ps-num { font-size: var(--ps-num-fs); }

        .ps-label {
          min-width: 0;
          font-size: var(--ps-row-fs);
        }

        .ps-arrow {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          width: var(--ps-arrow);
          height: var(--ps-arrow);
          border-radius: 9999px;
        }

        .ps-arrow > svg {
          width: var(--ps-arrow-svg);
          height: var(--ps-arrow-svg);
        }

        /* ── Category cards: 2 x 2 → 4 across (≥1024) ── */
        .ps-cats {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--ps-cats-gap);
          margin-top: var(--ps-cats-mt);
        }

        .ps-cat {
          height: 100%;
          min-width: 0;
          min-height: var(--ps-cat-min);
          padding: var(--ps-cat-pad);
        }

        .ps-cat-body {
          display: flex;
          flex-direction: column;
          gap: var(--ps-cat-gap);
          height: 100%;
        }

        .ps-cat-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: var(--ps-cat-icon);
          height: var(--ps-cat-icon);
          border-radius: 0.75rem;
        }

        .ps-cat-icon > svg {
          width: var(--ps-cat-icon-svg);
          height: var(--ps-cat-icon-svg);
        }

        .ps-cat-title {
          margin-bottom: 0.5rem;
          font-size: var(--ps-cat-title);
        }

        .ps-cat-text {
          font-size: var(--ps-cat-text);
          line-height: 1.7;
        }

        /* ══════════ Responsive scale ══════════ */

        /* ≥ 400px: large phones */
        @media (min-width: 400px) {
          .ps-root {
            --ps-p-fs: 0.96rem;
            --ps-row-px: 1.125rem;
            --ps-cat-pad: 1.125rem;
          }
        }

        /* ≥ 480px */
        @media (min-width: 480px) {
          .ps-root {
            --ps-head-mt: 1.375rem;
            --ps-marq-mt: 3rem;
            --ps-rows-mt: 3rem;
            --ps-cats-mt: 3rem;
            --ps-cats-gap: 0.875rem;
            --ps-h2-max: 3.75rem;
            --ps-p-fs: 1rem;
            --ps-row-fs: 1.3rem;
            --ps-cat-min: 9.5rem;
            --ps-cat-pad: 1.25rem;
            --ps-cat-title: 1.1rem;
          }
        }

        /* ≥ 640px: tablets. Skill rows go 2 columns, bigger pills and cards */
        @media (min-width: 640px) {
          .ps-root {
            --ps-head-mt: 1.5rem;
            --ps-p-mt: 1.25rem;
            --ps-marq-mt: 3.5rem;
            --ps-rows-mt: 3.5rem;
            --ps-cats-mt: 3.5rem;
            --ps-cats-gap: 1rem;
            --ps-h2-max: 4.25rem;
            --ps-p-fs: 1.0625rem;

            --ps-pill-px: 1.75rem;
            --ps-pill-py: 0.875rem;
            --ps-pill-fs: 1.15rem;
            --ps-pill-gap: 1rem;
            --ps-marq-gap: 1rem;

            --ps-row-min: 5.5rem;
            --ps-row-px: 1.5rem;
            --ps-row-py: 1.25rem;
            --ps-row-gap: 1.25rem;
            --ps-row-fs: 1.4rem;
            --ps-arrow: 2.5rem;
            --ps-arrow-svg: 1.125rem;

            --ps-cat-min: 11.25rem;
            --ps-cat-pad: 1.75rem;
            --ps-cat-icon: 3rem;
            --ps-cat-icon-svg: 1.375rem;
            --ps-cat-gap: 2rem;
            --ps-cat-title: 1.15rem;
            --ps-cat-text: 0.9rem;
          }

          .ps-rows { grid-template-columns: repeat(2, minmax(0, 1fr)); }

          .ps-row:nth-child(odd) {
            border-right: 1px solid rgba(255, 255, 255, 0.08);
          }

          /* 7 rows: let the last one span the full width, no dangling border */
          .ps-row:last-child:nth-child(odd) {
            grid-column: 1 / -1;
            border-right: 0;
          }
        }

        /* ≥ 768px */
        @media (min-width: 768px) {
          .ps-root {
            --ps-marq-mt: 4rem;
            --ps-rows-mt: 4rem;
            --ps-cats-mt: 4rem;
            --ps-cats-gap: 1.125rem;
            --ps-row-min: 6.25rem;
            --ps-row-px: 1.75rem;
            --ps-row-py: 1.5rem;
            --ps-row-fs: 1.5rem;
          }
        }

        /* ≥ 1024px: laptops. Category cards go 4 across */
        @media (min-width: 1024px) {
          .ps-root {
            --ps-marq-mt: 4.5rem;
            --ps-rows-mt: 4.5rem;
            --ps-cats-mt: 4.5rem;
            --ps-h2-max: 4.4rem;
            --ps-row-px: 2rem;
            --ps-row-fs: 1.55rem;
          }

          .ps-cats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        }

        /* ≥ 1280px: desktops */
        @media (min-width: 1280px) {
          .ps-root {
            --ps-cats-gap: 1.25rem;
            --ps-pill-px: 2rem;
            --ps-pill-fs: 1.25rem;
            --ps-row-min: 6.75rem;
            --ps-row-fs: 1.6rem;
            --ps-cat-min: 12.5rem;
            --ps-cat-pad: 2rem;
            --ps-cat-title: 1.2rem;
            --ps-cat-text: 0.95rem;
          }
        }

        /* ≥ 1536px: large monitors */
        @media (min-width: 1536px) {
          .ps-root {
            --ps-marq-mt: 5rem;
            --ps-rows-mt: 5rem;
            --ps-cats-mt: 5rem;
            --ps-cats-gap: 1.5rem;
            --ps-h2-max: 4.8rem;
            --ps-p-fs: 1.125rem;

            --ps-pill-px: 2.25rem;
            --ps-pill-py: 1rem;
            --ps-pill-fs: 1.35rem;

            --ps-row-min: 7.25rem;
            --ps-row-px: 2.25rem;
            --ps-row-fs: 1.75rem;
            --ps-arrow: 2.75rem;
            --ps-arrow-svg: 1.25rem;

            --ps-cat-min: 13.5rem;
            --ps-cat-pad: 2.25rem;
            --ps-cat-icon: 3.5rem;
            --ps-cat-icon-svg: 1.5rem;
            --ps-cat-title: 1.3rem;
            --ps-cat-text: 1rem;
          }
        }

        /* ≥ 1920px: ultra-wide */
        @media (min-width: 1920px) {
          .ps-root {
            --ps-h2-max: 5.2rem;
            --ps-pill-fs: 1.5rem;
            --ps-row-fs: 1.9rem;
          }
        }

        /* ── Very narrow phones ── */
        @media (max-width: 359px) {
          .ps-root {
            --ps-pill-px: 1rem;
            --ps-pill-fs: 1rem;
            --ps-row-px: 0.875rem;
            --ps-row-gap: 0.75rem;
            --ps-cat-pad: 0.875rem;
            --ps-cats-gap: 0.625rem;
          }
        }

        /* ── Reduced motion: stop the scrolling marquee ── */
        @media (prefers-reduced-motion: reduce) {
          .ps-root .animate-marquee,
          .ps-root .animate-marquee-reverse {
            animation: none !important;
          }
        }
      `}</style>

      <div className="container">
        <Reveal>
          <p className="section-label">02 / TECHNICAL SKILLS</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="ps-h2">
            Technologies I <span className="gradient-text">work with.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="ps-intro">
            Technologies and tools I&apos;m familiar with and use while
            building projects, developing applications, and improving my
            full-stack development skills.
          </p>
        </Reveal>
      </div>

      {/* MARQUEE (full width) */}
      <Reveal delay={0.2} className="ps-marq">
        <MarqueeRow />
        <MarqueeRow reverse outline />
      </Reveal>

      <div className="container">
        {/* SKILLS GRID */}
        <div className="ps-rows">
          {skills.map((skill, i) => (
            <SkillRow key={skill} skill={skill} index={i} />
          ))}
        </div>

        {/* CATEGORIES */}
        <div className="ps-cats">
          {categories.map((c, i) => (
            <CategoryCard key={c.title} index={i} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;