import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Code2, Server, Database } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

/* =========================================
   HEADING (word-by-word reveal)
========================================= */

const headingWords = [
  { t: "A" },
  { t: "developer" },
  { t: "focused" },
  { t: "on" },
  { t: "building", accent: true },
  { t: "things", accent: true },
  { t: "that" },
  { t: "matter." },
];

const headingContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const wordVariant = {
  hidden: { y: "110%", opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: EASE },
  },
};

/* Reduced-motion version: fade only */
const wordVariantReduced = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.01 } },
};

/* =========================================
   REVEAL WRAPPER (fade up on scroll)
========================================= */

function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 36 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={
        reduce
          ? { duration: 0.01 }
          : { duration: 0.9, delay, ease: EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   SKILL HIGHLIGHT CARDS
========================================= */

const highlights = [
  {
    icon: Code2,
    title: "Frontend",
    text: "Building clean, responsive and intuitive interfaces with React.",
    tags: ["React", "JavaScript", "Tailwind"],
  },
  {
    icon: Server,
    title: "Backend",
    text: "Creating functional APIs and server logic with Node.js and Express.js.",
    tags: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    icon: Database,
    title: "Database",
    text: "Designing and managing data for full-stack apps with MongoDB.",
    tags: ["MongoDB", "Mongoose", "Data modelling"],
  },
];

function HighlightCard({ icon: Icon, title, text, tags, index }) {
  const reduce = useReducedMotion();

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;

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
          : { duration: 0.9, delay: index * 0.12, ease: EASE }
      }
      className="min-w-0"
    >
      <div onPointerMove={onMove} className="pa-card card-premium">
        <div className="pa-card-body relative z-10">
          {/* Icon */}
          <span className="pa-icon border border-accent/25 bg-accent/10 text-accent">
            <Icon aria-hidden="true" />
          </span>

          <div className="pa-card-main">
            {/* Title */}
            <h3 className="pa-card-title">{title}</h3>

            {/* Description */}
            <p className="pa-card-text">{text}</p>

            {/* Tags */}
            <div className="pa-tags">
              {tags.map((tag) => (
                <span key={tag} className="tag max-w-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* =========================================
   ABOUT SECTION
========================================= */

function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="section pa-root">
      <style>{`
        .pa-root {
          /* responsive scale (overridden per breakpoint below) */
          --pa-intro-mt: 2rem;
          --pa-intro-gap: 2rem;          /* heading ↔ text */
          --pa-cards-mt: 3rem;
          --pa-cards-gap: 1rem;

          --pa-h2-max: 3.5rem;           /* headline also fluid via container width */
          --pa-h2-w: 100%;
          --pa-p-fs: 0.94rem;
          --pa-p-lh: 1.85;
          --pa-p-mb: 1.25rem;
          --pa-p-max: 35rem;
          --pa-link-fs: 0.9rem;
          --pa-sticky: 7rem;

          --pa-card-pad: 1.25rem;
          --pa-icon: 2.75rem;
          --pa-icon-svg: 1.25rem;
          --pa-icon-mb: 1.25rem;
          --pa-card-title: 1.125rem;
          --pa-card-text: 0.9rem;
          --pa-tags-mt: 1.25rem;
        }

        .pa-root .container { min-width: 0; }

        /* ── Intro: stacked → 2 columns (≥1024) ── */
        .pa-intro {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          align-items: start;
          gap: var(--pa-intro-gap);
          margin-top: var(--pa-intro-mt);
          min-width: 0;
        }

        .pa-head {
          min-width: 0;
          /* lets the headline size itself from the real column width */
          container-type: inline-size;
        }

        .pa-h2 {
          width: var(--pa-h2-w);
          max-width: 100%;
          font-size: clamp(2rem, 9.5vw, var(--pa-h2-max));
          font-size: clamp(2rem, 11.5cqi, var(--pa-h2-max));
          line-height: 1.12;
          letter-spacing: -0.06em;
        }

        .pa-copy {
          min-width: 0;
          max-width: var(--pa-p-max);
        }

        .pa-p {
          margin-bottom: var(--pa-p-mb);
          font-size: var(--pa-p-fs);
          line-height: var(--pa-p-lh);
        }

        .pa-copy > :last-child .pa-link { margin-top: 0.25rem; }

        .pa-link {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          min-height: 2.75rem;
          font-size: var(--pa-link-fs);
          font-weight: 600;
        }

        .pa-link-arrow {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          width: 2.25rem;
          height: 2.25rem;
          border-radius: 9999px;
        }

        /* ── Cards: 1 column (stacked) → 3 columns (≥1024) ── */
        .pa-cards {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: var(--pa-cards-gap);
          margin-top: var(--pa-cards-mt);
          min-width: 0;
        }

        .pa-card {
          height: 100%;
          min-width: 0;
          padding: var(--pa-card-pad);
        }

        .pa-card-body {
          display: flex;
          flex-direction: column;
        }

        .pa-icon {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          width: var(--pa-icon);
          height: var(--pa-icon);
          margin-bottom: var(--pa-icon-mb);
          border-radius: 0.75rem;
        }

        .pa-icon > svg {
          width: var(--pa-icon-svg);
          height: var(--pa-icon-svg);
        }

        .pa-card-main { min-width: 0; }

        .pa-card-title {
          margin-bottom: 0.65rem;
          font-size: var(--pa-card-title);
        }

        .pa-card-text {
          font-size: var(--pa-card-text);
          line-height: 1.8;
        }

        .pa-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: var(--pa-tags-mt);
        }

        /* ══════════ Responsive scale ══════════ */

        /* ≥ 400px: large phones */
        @media (min-width: 400px) {
          .pa-root {
            --pa-intro-gap: 2.25rem;
            --pa-p-fs: 0.96rem;
            --pa-card-pad: 1.375rem;
          }
        }

        /* ≥ 480px */
        @media (min-width: 480px) {
          .pa-root {
            --pa-intro-mt: 2.5rem;
            --pa-cards-mt: 3.25rem;
            --pa-cards-gap: 1.125rem;
            --pa-h2-max: 3.75rem;
            --pa-p-fs: 1rem;
            --pa-card-pad: 1.5rem;
            --pa-icon: 3rem;
            --pa-card-title: 1.15rem;
          }
        }

        /* ≥ 640px: tablets. Cards become horizontal rows (icon left, text right) */
        @media (min-width: 640px) {
          .pa-root {
            --pa-intro-mt: 2.75rem;
            --pa-intro-gap: 2.5rem;
            --pa-cards-mt: 3.5rem;
            --pa-cards-gap: 1.25rem;
            --pa-h2-max: 4.25rem;
            --pa-h2-w: 44rem;
            --pa-p-fs: 1.0625rem;
            --pa-p-lh: 1.9;
            --pa-p-mb: 1.5rem;
            --pa-p-max: 40rem;
            --pa-link-fs: 0.95rem;
            --pa-card-pad: 1.75rem;
            --pa-icon: 3.25rem;
            --pa-icon-svg: 1.375rem;
            --pa-card-title: 1.25rem;
            --pa-card-text: 0.95rem;
          }

          .pa-card-body {
            flex-direction: row;
            align-items: flex-start;
            gap: 1.5rem;
          }

          .pa-icon { margin-bottom: 0; }
        }

        /* ≥ 768px */
        @media (min-width: 768px) {
          .pa-root {
            --pa-intro-gap: 3rem;
            --pa-cards-mt: 4rem;
            --pa-h2-max: 4.5rem;
            --pa-card-pad: 2rem;
          }

          .pa-card-body { gap: 1.75rem; }
        }

        /* ≥ 1024px: laptops. Heading left (sticky), text right, 3 card columns */
        @media (min-width: 1024px) {
          .pa-root {
            --pa-intro-mt: 3rem;
            --pa-intro-gap: 5rem;
            --pa-cards-mt: 5rem;
            --pa-h2-max: 4.4rem;
            --pa-h2-w: 36.25rem;
            --pa-p-max: 35rem;
            --pa-card-pad: 2rem;
            --pa-icon-mb: 1.5rem;
            --pa-sticky: 7.5rem;
          }

          .pa-intro {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .pa-head {
            position: sticky;
            top: var(--pa-sticky);
          }

          .pa-cards {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .pa-card-body {
            flex-direction: column;
            gap: 0;
          }

          .pa-icon { margin-bottom: var(--pa-icon-mb); }
        }

        /* ≥ 1280px: desktops */
        @media (min-width: 1280px) {
          .pa-root {
            --pa-intro-gap: 6rem;
            --pa-cards-gap: 1.5rem;
            --pa-card-pad: 2.25rem;
            --pa-card-title: 1.3rem;
            --pa-card-text: 1rem;
          }
        }

        /* ≥ 1536px: large monitors */
        @media (min-width: 1536px) {
          .pa-root {
            --pa-intro-gap: 7rem;
            --pa-cards-mt: 6rem;
            --pa-cards-gap: 1.75rem;
            --pa-h2-max: 4.8rem;
            --pa-p-fs: 1.125rem;
            --pa-p-max: 38rem;
            --pa-link-fs: 1rem;
            --pa-card-pad: 2.5rem;
            --pa-icon: 3.5rem;
            --pa-icon-svg: 1.5rem;
            --pa-card-title: 1.4rem;
            --pa-card-text: 1.0625rem;
            --pa-sticky: 8rem;
          }
        }

        /* ≥ 1920px: ultra-wide */
        @media (min-width: 1920px) {
          .pa-root {
            --pa-h2-max: 5.2rem;
            --pa-p-fs: 1.1875rem;
          }
        }

        /* ── Very narrow phones ── */
        @media (max-width: 359px) {
          .pa-root {
            --pa-card-pad: 1.125rem;
            --pa-p-fs: 0.9rem;
          }
        }
      `}</style>

      <div className="container">
        {/* Section label */}
        <Reveal>
          <p className="section-label">01 / ABOUT ME</p>
        </Reveal>

        {/* =========================================
            INTRODUCTION
        ========================================= */}

        <div className="pa-intro">
          {/* HEADING */}
          <div className="pa-head">
            <motion.h2
              variants={headingContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="pa-h2 font-semibold"
            >
              {headingWords.map((w, i) => (
                <span
                  key={i}
                  className="mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-bottom"
                >
                  <motion.span
                    variants={reduce ? wordVariantReduced : wordVariant}
                    className={`inline-block ${w.accent ? "gradient-text" : ""}`}
                  >
                    {w.t}
                  </motion.span>
                </span>
              ))}
            </motion.h2>
          </div>

          {/* DESCRIPTION */}
          <div className="pa-copy">
            <Reveal delay={0.1}>
              <p className="pa-p">
                I&apos;m Adil Abdullah, a Full-Stack MERN Developer with a
                background in Software Development. I enjoy turning ideas
                into practical web applications and creating digital
                experiences that are both useful and intuitive.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="pa-p">
                I work with React, Node.js, Express.js, and MongoDB to build
                full-stack applications. Through personal projects and
                hands-on learning, I&apos;m continuously strengthening my
                development skills and exploring better ways to solve
                problems.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="pa-p">
                I&apos;m currently looking forward to opportunities where I
                can apply my knowledge, learn from experienced developers,
                and grow as a developer.
              </p>
            </Reveal>

            {/* Contact link */}
            <Reveal delay={0.4}>
              <a href="#contact" className="pa-link group text-accent">
                <span className="relative">
                  Let&apos;s work together

                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                </span>

                <span className="pa-link-arrow border border-accent/40 transition-all duration-300 group-hover:bg-accent group-hover:text-[#08090B]">
                  <ArrowUpRight className="size-[1.0625rem]" />
                </span>
              </a>
            </Reveal>
          </div>
        </div>

        {/* =========================================
            HIGHLIGHT CARDS
        ========================================= */}

        <div className="pa-cards">
          {highlights.map((h, i) => (
            <HighlightCard key={h.title} index={i} {...h} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;