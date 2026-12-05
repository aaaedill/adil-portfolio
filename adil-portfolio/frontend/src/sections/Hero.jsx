import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { ArrowDown, ArrowUpRight, Mail, Code2, Terminal } from "lucide-react";

/* =========================================
   CONFIG
========================================= */

const ROLES = [
  "Full-Stack MERN Developer",
  "React Developer",
  "Node.js Backend Builder",
  "Problem Solver",
];

const EASE = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const maskLine = {
  hidden: { y: "115%" },
  show: { y: 0, transition: { duration: 1.1, ease: EASE } },
};

/* Reduced-motion versions: fade only, no movement */
const fadeUpReduced = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.01 } },
};

const maskLineReduced = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.01 } },
};

/* Layout + sizing live in the scoped CSS below (.ph-soc). Only colours here. */
const socialClass =
  "ph-soc group border border-white/20 bg-white/[0.06] text-ink transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-[#08090B]";

/* =========================================
   HOOK: TYPEWRITER
========================================= */

function useTypewriter(words, active) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (!active) return;

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const word = words[wordIndex];

      charIndex += deleting ? -1 : 1;
      setText(word.slice(0, charIndex));

      let delay = deleting ? 35 : 70;

      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1600;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 350;
      }

      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 700);

    return () => clearTimeout(timer);
  }, [active, words]);

  return text;
}

/* =========================================
   MAGNETIC WRAPPER
   Mouse only: touch devices get normal taps.
========================================= */

function Magnetic({ children, className = "inline-block max-w-full" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.25 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.25 });

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;

    const r = ref.current.getBoundingClientRect();

    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   3D TILT CARD
   Mouse only: no stuck tilt on touch devices.
========================================= */

function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), {
    stiffness: 160,
    damping: 18,
  });

  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), {
    stiffness: 160,
    damping: 18,
  });

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;

    const r = ref.current.getBoundingClientRect();

    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   CODE WINDOW CONTENT
========================================= */

const G = ({ children }) => <span className="text-accent">{children}</span>;

const codeLines = [
  {
    indent: 0,
    content: (
      <>
        <span className="text-purple-400">const</span> developer = {"{"}
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        name: <G>'Adil Abdullah'</G>,
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        role: <G>'MERN Developer'</G>,
      </>
    ),
  },
  {
    indent: 1,
    content: <>skills: [</>,
  },
  {
    indent: 2,
    content: (
      <>
        <G>'React'</G>,
      </>
    ),
  },
  {
    indent: 2,
    content: (
      <>
        <G>'Node.js'</G>,
      </>
    ),
  },
  {
    indent: 2,
    content: (
      <>
        <G>'MongoDB'</G>
      </>
    ),
  },
  {
    indent: 1,
    content: <>],</>,
  },
  {
    indent: 1,
    content: (
      <>
        passion: <G>'Building'</G>
      </>
    ),
  },
  {
    indent: 0,
    content: <>{"}"}</>,
  },
];

/* =========================================
   HERO
========================================= */

function Hero({ ready = true }) {
  const typed = useTypewriter(ROLES, ready);
  const reduce = useReducedMotion();

  const state = ready ? "show" : "hidden";

  const fadeUpV = reduce ? fadeUpReduced : fadeUp;
  const maskLineV = reduce ? maskLineReduced : maskLine;

  return (
    <section id="home" className="ph-root">
      <style>{`
        .ph-root {
          /* responsive scale (overridden per breakpoint below) */
          --ph-pt: 6.5rem;              /* clears the fixed navbar */
          --ph-pb: 3.5rem;
          --ph-gap: 2.75rem;            /* gap between text and code window */

          --ph-badge-fs: 0.66rem;
          --ph-badge-px: 0.875rem;
          --ph-badge-py: 0.5rem;
          --ph-badge-mb: 1.25rem;
          --ph-role-fs: 0.65rem;
          --ph-role-mb: 1.25rem;

          --ph-title-max: 3.6rem;       /* headline is also fluid via container width */
          --ph-desc-fs: 0.94rem;
          --ph-desc-mt: 1.25rem;
          --ph-desc-max: 32.5rem;

          --ph-cta-mt: 1.75rem;
          --ph-cta-gap: 0.75rem;
          --ph-btn-px: 1.1rem;
          --ph-btn-py: 0.75rem;
          --ph-btn-fs: 0.82rem;

          --ph-soc-mt: 1.5rem;
          --ph-soc-gap: 0.5rem;
          --ph-soc-fs: 0.72rem;
          --ph-soc-icon: 1.1rem;

          --ph-stage-px: 1.75rem;
          --ph-stage-max: 32.5rem;
          --ph-card-max: 22rem;
          --ph-card-r: 1.15rem;
          --ph-head-h: 3rem;
          --ph-head-px: 1rem;
          --ph-code-px: 0.875rem;
          --ph-code-py: 1.25rem;
          --ph-code-lh: 1.95;
          --ph-gutter-mr: 0.75rem;

          --ph-tag-fs: 0.64rem;
          --ph-tag-px: 0.65rem;
          --ph-tag-py: 0.5rem;
          --ph-tag-icon: 0.875rem;
          --ph-tag-x: 1rem;
          --ph-blur: 4rem;

          position: relative;
          display: flex;
          align-items: center;
          min-height: 100vh;
          min-height: 100svh;
          overflow: hidden;
          padding-top: calc(var(--ph-pt) + env(safe-area-inset-top, 0px));
          padding-bottom: calc(var(--ph-pb) + env(safe-area-inset-bottom, 0px));
        }

        /* ── Layout: 1 column → 2 columns (≥1024) ── */
        .ph-grid {
          position: relative;
          z-index: 10;
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          align-items: center;
          gap: var(--ph-gap);
          width: 100%;
          min-width: 0;
        }

        .ph-copy {
          min-width: 0;
          width: 100%;
          /* lets the headline size itself from the real column width */
          container-type: inline-size;
        }

        /* ── Badge + role ── */
        .ph-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          max-width: 100%;
          margin-bottom: var(--ph-badge-mb);
          padding: var(--ph-badge-py) var(--ph-badge-px);
          border-radius: 9999px;
        }

        .ph-badge-text {
          white-space: nowrap;
          font-size: var(--ph-badge-fs);
        }

        .ph-role-wrap {
          min-height: 1.7em;
          margin-bottom: var(--ph-role-mb);
        }

        .ph-role {
          font-size: var(--ph-role-fs);
        }

        /* ── Headline ── */
        .ph-title {
          max-width: 100%;
          font-size: clamp(2rem, 10vw, var(--ph-title-max));
          font-size: clamp(2rem, 11cqi, var(--ph-title-max));
          line-height: 1.06;
          letter-spacing: -0.065em;
        }

        .ph-desc {
          max-width: var(--ph-desc-max);
          margin-top: var(--ph-desc-mt);
          font-size: var(--ph-desc-fs);
          line-height: 1.8;
        }

        /* ── Buttons: share the row on phones, natural width from 640px ── */
        .ph-cta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: var(--ph-cta-gap);
          margin-top: var(--ph-cta-mt);
        }

        .ph-mag { display: block; flex: 1 1 auto; max-width: 100%; }

        .ph-root .ph-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          min-height: 2.75rem;
          padding: var(--ph-btn-py) var(--ph-btn-px);
          font-size: var(--ph-btn-fs);
        }

        /* ── Social links: 3 equal tiles on phones, pills from 480px ── */
        .ph-socials {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--ph-soc-gap);
          margin-top: var(--ph-soc-mt);
        }

        .ph-soc {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.3rem;
          min-height: 3.5rem;
          padding: 0.55rem 0.25rem;
          border-radius: 0.9rem;
          font-size: var(--ph-soc-fs);
          font-weight: 500;
        }

        .ph-soc > svg {
          flex-shrink: 0;
          width: var(--ph-soc-icon);
          height: var(--ph-soc-icon);
        }

        /* ── Code window stage ── */
        .ph-stage {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-width: 0;
          max-width: var(--ph-stage-max);
          margin: 0 auto;
          padding: 0 var(--ph-stage-px);
        }

        .ph-glow {
          position: absolute;
          inset: 8%;
          border-radius: 9999px;
          opacity: 0.13;
          filter: blur(var(--ph-blur));
          pointer-events: none;
        }

        .ph-card-wrap {
          position: relative;
          z-index: 10;
          width: 100%;
          min-width: 0;
          max-width: var(--ph-card-max);
          /* code text scales with the real card width */
          container-type: inline-size;
        }

        .ph-card {
          overflow: hidden;
          border-radius: var(--ph-card-r);
        }

        .ph-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: var(--ph-head-h);
          padding: 0 var(--ph-head-px);
        }

        .ph-file {
          font-size: 0.72rem;
        }

        .ph-code {
          overflow-x: auto;
          padding: var(--ph-code-py) var(--ph-code-px);
          font-size: 0.7rem;
          font-size: clamp(0.7rem, 4.1cqi, 1rem);
          line-height: var(--ph-code-lh);
          scrollbar-width: none;
        }

        .ph-code::-webkit-scrollbar { display: none; }

        .ph-line { display: flex; white-space: nowrap; }

        .ph-gutter {
          flex-shrink: 0;
          width: 1.25em;
          margin-right: var(--ph-gutter-mr);
          text-align: right;
          user-select: none;
        }

        .ph-comment {
          display: flex;
          margin-top: 0.6em;
          white-space: nowrap;
          font-size: 0.88em;
        }

        /* ── Floating tags ── */
        .ph-tag {
          position: absolute;
          z-index: 20;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: var(--ph-tag-py) var(--ph-tag-px);
          border-radius: 0.75rem;
          font-size: var(--ph-tag-fs);
          white-space: nowrap;
        }

        .ph-tag > svg {
          flex-shrink: 0;
          width: var(--ph-tag-icon);
          height: var(--ph-tag-icon);
        }

        /* phones: tags straddle the card edges so they never cover the code */
        .ph-tag--a { top: -0.85rem; right: var(--ph-tag-x); }
        .ph-tag--b { bottom: -0.85rem; left: var(--ph-tag-x); }

        /* ── Scroll indicator: only where there is room ── */
        .ph-scroll { display: none; }

        /* ══════════ Responsive scale ══════════ */

        /* ≥ 400px: large phones */
        @media (min-width: 400px) {
          .ph-root {
            --ph-badge-fs: 0.7rem;
            --ph-role-fs: 0.69rem;
            --ph-title-max: 3.9rem;
            --ph-desc-fs: 0.96rem;
            --ph-btn-px: 1.25rem;
            --ph-btn-fs: 0.86rem;
            --ph-soc-fs: 0.76rem;
            --ph-stage-px: 2.25rem;
            --ph-code-px: 1rem;
          }
        }

        /* ≥ 480px: socials become pills, bigger card */
        @media (min-width: 480px) {
          .ph-root {
            --ph-pt: 7rem;
            --ph-gap: 3rem;
            --ph-badge-fs: 0.72rem;
            --ph-title-max: 4rem;
            --ph-desc-fs: 1rem;
            --ph-btn-px: 1.5rem;
            --ph-soc-mt: 1.75rem;
            --ph-soc-fs: 0.85rem;
            --ph-soc-icon: 1.15rem;
            --ph-stage-px: 1.5rem;
            --ph-card-max: 25rem;
            --ph-tag-x: 1.25rem;
          }

          .ph-socials {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
          }

          .ph-soc {
            flex-direction: row;
            gap: 0.6rem;
            min-height: 2.75rem;
            padding: 0.6rem 1.1rem;
            border-radius: 9999px;
          }
        }

        /* ≥ 640px: tablets (portrait). Bigger type, buttons keep natural width */
        @media (min-width: 640px) {
          .ph-root {
            --ph-pt: 7.5rem;
            --ph-pb: 5rem;
            --ph-badge-px: 1rem;
            --ph-badge-mb: 1.5rem;
            --ph-badge-fs: 0.75rem;
            --ph-role-fs: 0.75rem;
            --ph-role-mb: 1.5rem;
            --ph-title-max: 4.75rem;
            --ph-desc-fs: 1.0625rem;
            --ph-desc-mt: 1.5rem;
            --ph-cta-mt: 2rem;
            --ph-cta-gap: 0.875rem;
            --ph-btn-px: 1.75rem;
            --ph-btn-fs: 0.92rem;
            --ph-soc-mt: 2rem;
            --ph-soc-fs: 0.9rem;
            --ph-soc-icon: 1.25rem;
            --ph-stage-px: 1rem;
            --ph-card-max: 28rem;
            --ph-card-r: 1rem;
            --ph-head-h: 3.25rem;
            --ph-head-px: 1.25rem;
            --ph-code-px: 1.5rem;
            --ph-code-py: 1.75rem;
            --ph-code-lh: 2.05;
            --ph-gutter-mr: 1.25rem;
            --ph-tag-fs: 0.8rem;
            --ph-tag-px: 1rem;
            --ph-tag-py: 0.75rem;
            --ph-tag-icon: 1.0625rem;
            --ph-tag-x: -0.75rem;
            --ph-blur: 6.875rem;
          }

          .ph-mag { flex: 0 0 auto; }
          .ph-root .ph-btn { width: auto; }

          .ph-tag { gap: 0.625rem; }
          .ph-tag--a { top: 7%; }
          .ph-tag--b { bottom: 8%; }
        }

        /* ≥ 768px */
        @media (min-width: 768px) {
          .ph-root {
            --ph-pt: 8rem;
            --ph-gap: 3.5rem;
            --ph-desc-max: 36rem;
            --ph-title-max: 5rem;
          }
        }

        /* ≥ 1024px: laptops. Text left, code window right */
        @media (min-width: 1024px) {
          .ph-root {
            --ph-pb: 6.5rem;
            --ph-gap: 4rem;
            --ph-title-max: 4.9rem;
            --ph-desc-max: 32.5rem;
            --ph-btn-fs: 0.95rem;
            --ph-cta-mt: 2.25rem;
            --ph-soc-mt: 2.5rem;
            --ph-soc-fs: 0.9rem;
            --ph-stage-px: 0px;
            --ph-stage-max: 30rem;
            --ph-card-max: 25rem;
            --ph-code-px: 1.25rem;
            --ph-tag-x: -1.5rem;
          }

          .ph-grid {
            grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
          }

          .ph-soc { padding-left: 1.25rem; padding-right: 1.25rem; }
        }

        /* Scroll hint only when the screen is tall enough to hold it */
        @media (min-width: 1024px) and (min-height: 680px) {
          .ph-scroll { display: flex; }
        }

        /* ≥ 1280px: desktops */
        @media (min-width: 1280px) {
          .ph-root {
            --ph-gap: 5rem;
            --ph-badge-fs: 0.78rem;
            --ph-role-fs: 0.78rem;
            --ph-desc-fs: 1.0625rem;
            --ph-stage-max: 32rem;
            --ph-card-max: 28rem;
            --ph-code-px: 1.5rem;
            --ph-tag-x: -2rem;
          }
        }

        /* ≥ 1536px: large monitors */
        @media (min-width: 1536px) {
          .ph-root {
            --ph-pt: 9rem;
            --ph-pb: 7rem;
            --ph-gap: 6rem;
            --ph-badge-fs: 0.8rem;
            --ph-role-fs: 0.82rem;
            --ph-title-max: 5.5rem;
            --ph-desc-fs: 1.125rem;
            --ph-desc-max: 36rem;
            --ph-btn-px: 2rem;
            --ph-btn-py: 0.9rem;
            --ph-btn-fs: 1rem;
            --ph-soc-fs: 0.95rem;
            --ph-stage-max: 35rem;
            --ph-card-max: 31rem;
            --ph-tag-fs: 0.88rem;
            --ph-tag-icon: 1.15rem;
          }
        }

        /* ≥ 1920px: ultra-wide */
        @media (min-width: 1920px) {
          .ph-root {
            --ph-title-max: 6rem;
            --ph-desc-fs: 1.1875rem;
            --ph-stage-max: 37rem;
            --ph-card-max: 33rem;
          }
        }

        /* ── Very narrow phones ── */
        @media (max-width: 359px) {
          .ph-root {
            --ph-stage-px: 1.25rem;
            --ph-badge-px: 0.75rem;
            --ph-btn-px: 0.9rem;
            --ph-btn-fs: 0.78rem;
          }
        }

        /* ── Short landscape phones ── */
        @media (max-height: 500px) and (orientation: landscape) {
          .ph-root {
            --ph-pt: 5.5rem;
            --ph-pb: 2rem;
          }
        }

        /* ── Reduced motion ── */
        @media (prefers-reduced-motion: reduce) {
          .ph-root .animate-spin-slow { animation: none !important; }
        }
      `}</style>

      {/* Soft top spotlight */}
      <div className="spotlight pointer-events-none absolute inset-x-0 top-0 h-[70%]" />

      {/* Main content */}
      <div className="container ph-grid">
        {/* =========================================
            LEFT CONTENT
        ========================================= */}

        <motion.div
          variants={container}
          initial="hidden"
          animate={state}
          className="ph-copy"
        >
          {/* Availability badge */}
          <motion.div variants={fadeUpV}>
            <div className="glass ph-badge">
              <span className="status-dot shrink-0" />

              <span className="ph-badge-text font-mono text-ink-soft">
                Available for opportunities
              </span>
            </div>
          </motion.div>

          {/* Typed role */}
          <motion.div variants={fadeUpV} className="ph-role-wrap">
            <span className="ph-role section-label caret uppercase">
              {typed}
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="ph-title font-semibold">
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span className="block" variants={maskLineV}>
                Building modern
              </motion.span>
            </span>

            <span className="block overflow-hidden pb-[0.14em]">
              <motion.span className="block" variants={maskLineV}>
                web <span className="gradient-text">experiences.</span>
              </motion.span>
            </span>
          </h1>

          {/* Description */}
          <motion.p variants={fadeUpV} className="ph-desc">
            Hi, I&apos;m Adil Abdullah. I build modern web applications using
            the MERN stack, combining clean interfaces with functional backend
            systems.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={fadeUpV} className="ph-cta">
            <Magnetic className="ph-mag">
              <a href="#projects" className="btn btn-primary ph-btn">
                Explore My Work
                <ArrowUpRight className="size-[1.05rem] shrink-0" />
              </a>
            </Magnetic>

            <Magnetic className="ph-mag">
              <a href="#contact" className="btn btn-ghost ph-btn">
                Get In Touch
              </a>
            </Magnetic>
          </motion.div>

          {/* Social links */}
          <motion.div variants={fadeUpV} className="ph-socials">
            {/* GitHub */}
            <a
              href="https://github.com/aaaedill"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={socialClass}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.26 3.17 1.72.1-.72.39-1.2.71-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.14-2.97-.11-.28-.5-1.4.11-2.92 0 0 .93-.3 3.05 1.13a10.6 10.6 0 0 1 5.55 0c2.12-1.43 3.05-1.13 3.05-1.13.61 1.52.22 2.64.11 2.92.71.77 1.14 1.76 1.14 2.97 0 4.27-2.61 5.21-5.09 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              GitHub
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/adil-abdullah-5a7482386"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={socialClass}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.1 18.9H5.2V9.6h2.9ZM6.65 8.33a1.68 1.68 0 1 1 .02-3.36 1.68 1.68 0 0 1-.02 3.36ZM18.9 18.9H16v-4.52c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.6h-2.9V9.6h2.78v1.27h.04a3.05 3.05 0 0 1 2.74-1.5c2.93 0 3.47 1.93 3.47 4.44Z" />
              </svg>
              LinkedIn
            </a>

            {/* Email */}
            <a
              href="mailto:adilabd1313@gmail.com"
              aria-label="Email"
              className={socialClass}
            >
              <Mail aria-hidden="true" />
              Email
            </a>
          </motion.div>
        </motion.div>

        {/* =========================================
            RIGHT: CODE WINDOW
        ========================================= */}

        <motion.div
          initial={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.92, y: 40 }
          }
          animate={
            ready
              ? reduce
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
              : reduce
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.92, y: 40 }
          }
          transition={
            reduce
              ? { duration: 0.01 }
              : { duration: 1.2, delay: 0.5, ease: EASE }
          }
          className="ph-stage"
        >
          {/* Glow */}
          <div className="ph-glow bg-accent" />

          {/* Outer rotating ring */}
          <div className="pointer-events-none absolute inset-[1%] animate-spin-slow rounded-full border border-dashed border-white/[0.07]" />

          {/* Inner rotating ring */}
          <div className="pointer-events-none absolute inset-[10%] animate-spin-slow rounded-full border border-white/[0.05] [animation-direction:reverse]" />

          {/* Code card */}
          <TiltCard className="ph-card-wrap">
            <div className="ph-card border-gradient bg-[#111318]/90 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.7),0_0_60px_rgba(163,230,53,0.08)] backdrop-blur-xl">
              {/* Window header */}
              <div className="ph-head border-b border-white/[0.07] bg-[#181B21]">
                <div className="flex gap-2">
                  <span className="size-[0.6rem] rounded-full bg-[#EF4444]" />
                  <span className="size-[0.6rem] rounded-full bg-[#EAB308]" />
                  <span className="size-[0.6rem] rounded-full bg-[#22C55E]" />
                </div>

                <span className="ph-file font-mono text-ink-mute">
                  developer.js
                </span>
              </div>

              {/* Code content */}
              <div className="ph-code font-mono text-[#E4E4E7]">
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, x: -14 }}
                    animate={
                      ready
                        ? { opacity: 1, x: 0 }
                        : reduce
                          ? { opacity: 0 }
                          : { opacity: 0, x: -14 }
                    }
                    transition={{
                      delay: reduce ? 0 : 1 + i * 0.12,
                      duration: reduce ? 0.01 : 0.5,
                      ease: EASE,
                    }}
                    className="ph-line"
                  >
                    <span className="ph-gutter text-ink-mute/50">{i + 1}</span>

                    <span style={{ paddingLeft: `${line.indent * 1.7}em` }}>
                      {line.content}
                    </span>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={ready ? { opacity: 1 } : { opacity: 0 }}
                  transition={{
                    delay: reduce ? 0 : 2.4,
                    duration: reduce ? 0.01 : 0.6,
                  }}
                  className="ph-comment text-ink-mute"
                >
                  <span className="ph-gutter" />

                  {"// Always learning. Always building."}

                  <span className="caret" />
                </motion.div>
              </div>
            </div>
          </TiltCard>

          {/* =========================================
              FLOATING TAGS
          ========================================= */}

          {/* Clean Code */}
          <motion.div
            animate={reduce ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="ph-tag ph-tag--a glass text-ink shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
          >
            <Code2 className="text-accent" />

            <span>Clean Code</span>
          </motion.div>

          {/* Full Stack */}
          <motion.div
            animate={reduce ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="ph-tag ph-tag--b glass text-ink shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
          >
            <Terminal className="text-accent" />

            <span>Full Stack</span>
          </motion.div>
        </motion.div>
      </div>

      {/* =========================================
          SCROLL INDICATOR
      ========================================= */}

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: reduce ? 0 : 2, duration: reduce ? 0.01 : 1 }}
        className="ph-scroll group absolute bottom-8 left-1/2 z-10 -translate-x-1/2 items-center gap-3 font-mono text-[0.65rem] tracking-[0.14em] text-ink-mute transition-colors hover:text-accent"
      >
        <span className="flex h-9 w-[22px] justify-center rounded-full border border-white/20 pt-2 group-hover:border-accent">
          <motion.span
            animate={
              reduce ? undefined : { y: [0, 10, 0], opacity: [1, 0.2, 1] }
            }
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-accent"
          />
        </span>

        <span>SCROLL TO EXPLORE</span>

        <ArrowDown className="size-3.5" />
      </motion.a>
    </section>
  );
}

export default Hero;