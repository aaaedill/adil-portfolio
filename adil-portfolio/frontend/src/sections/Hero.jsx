import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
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

const EASE = [0.16, 1, 0.3, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: EASE },
  },
};

const maskLine = {
  hidden: { y: "110%", rotate: 2 },
  show: { y: 0, rotate: 0, transition: { duration: 1.2, ease: EASE } },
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

/* =========================================
   SOCIAL LINKS
========================================= */

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/aaaedill",
    external: true,
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.26 3.17 1.72.1-.72.39-1.2.71-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.14-2.97-.11-.28-.5-1.4.11-2.92 0 0 .93-.3 3.05 1.13a10.6 10.6 0 0 1 5.55 0c2.12-1.43 3.05-1.13 3.05-1.13.61 1.52.22 2.64.11 2.92.71.77 1.14 1.76 1.14 2.97 0 4.27-2.61 5.21-5.09 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/adil-abdullah-5a7482386",
    external: true,
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.1 18.9H5.2V9.6h2.9ZM6.65 8.33a1.68 1.68 0 1 1 .02-3.36 1.68 1.68 0 0 1-.02 3.36ZM18.9 18.9H16v-4.52c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.6h-2.9V9.6h2.78v1.27h.04a3.05 3.05 0 0 1 2.74-1.5c2.93 0 3.47 1.93 3.47 4.44Z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:adilabd1313@gmail.com",
    external: false,
    icon: <Mail aria-hidden="true" />,
  },
];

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

      let delay = deleting ? 32 : 65;

      if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 380;
      }

      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 900);

    return () => clearTimeout(timer);
  }, [active, words]);

  return text;
}

/* =========================================
   MAGNETIC WRAPPER
   Mouse: follows the cursor.
   Touch: gets a soft press-scale instead.
========================================= */

function Magnetic({ children, className = "inline-block max-w-full" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.3 });

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;

    const r = ref.current.getBoundingClientRect();

    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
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
      whileTap={reduce ? undefined : { scale: 0.97 }}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   STACK LAYERS (inside the eclipse)
   Mouse: layers spread apart on hover.
   Touch / keyboard: tap or press Enter.
========================================= */

const LAYERS = [
  { name: "React", kind: "Frontend", color: "#FF8A65", top: 32.5, shift: -4 },
  { name: "Node.js", kind: "Backend", color: "#B07CFF", top: 45.8, shift: 0 },
  { name: "MongoDB", kind: "Database", color: "#6E4BC4", top: 59.2, shift: 4 },
];

function StackLayers({ ready }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  const enter = (delay) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: -28 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: reduce ? 0.01 : 0.9, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <div
      className={`ph-stack ${open ? "is-open" : ""}`}
      tabIndex={0}
      aria-label="My stack. Press Enter to separate the layers."
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onPointerUp={(e) => e.pointerType !== "mouse" && setOpen((o) => !o)}
      onKeyDown={(e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        setOpen((o) => !o);
      }}
    >
      <div className="ph-eclipse" aria-hidden="true" />

      <motion.div className="ph-who" {...enter(0.5)}>
        <p className="ph-who-name">Adil Abdullah</p>
        <p className="ph-who-role">MERN Developer</p>
      </motion.div>

      {/* Painted bottom-up so upper layers overlap lower ones */}
      {[...LAYERS].reverse().map((layer, i) => (
        <div
          key={layer.name}
          className="ph-layer"
          style={{
            top: `${layer.top}%`,
            "--c": layer.color,
            "--shift": `${layer.shift}cqi`,
          }}
        >
          <motion.div {...enter(0.7 + i * 0.18)}>
            <div
              className="ph-float"
              style={{ animationDelay: `${i * -2.2}s` }}
            >
              <span className="ph-slab" aria-hidden="true" />
              <span className="ph-lead" aria-hidden="true" />
              <span className="ph-label">
                <strong>{layer.name}</strong>
                <small>{layer.kind}</small>
              </span>
            </div>
          </motion.div>
        </div>
      ))}

      {/* Floating tags */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="ph-tag ph-tag--a"
      >
        <Code2 className="ph-tag-icon" aria-hidden="true" />
        Clean Code
      </motion.div>

      <motion.div
        animate={reduce ? undefined : { y: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="ph-tag ph-tag--b"
      >
        <Terminal className="ph-tag-icon" aria-hidden="true" />
        Full Stack
      </motion.div>

      <motion.div className="ph-motto" {...enter(1.5)}>
        <span>Passion · Building</span>
        <p>Always learning. Always building.</p>
      </motion.div>
    </div>
  );
}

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
          --ph-gap: 3rem;               /* gap between text and code window */

          --ph-badge-fs: 0.68rem;
          --ph-badge-px: 0.875rem;
          --ph-badge-py: 0.45rem;
          --ph-badge-mb: 1.5rem;
          --ph-role-fs: 0.68rem;
          --ph-role-mb: 1.1rem;

          --ph-title-max: 3.6rem;       /* headline is also fluid via container width */
          --ph-desc-fs: 0.95rem;
          --ph-desc-mt: 1.25rem;
          --ph-desc-max: 32rem;

          --ph-cta-mt: 1.75rem;
          --ph-cta-gap: 0.625rem;
          --ph-btn-px: 1.1rem;
          --ph-btn-py: 0.75rem;
          --ph-btn-fs: 0.86rem;

          --ph-soc-mt: 1.75rem;
          --ph-soc-pt: 1.5rem;
          --ph-soc-gap: 0.5rem;
          --ph-soc-fs: 0.74rem;
          --ph-soc-icon: 1.05rem;

          --ph-stage-max: 32rem;

          --ph-tag-fs: 0.66rem;
          --ph-tag-px: 0.7rem;
          --ph-tag-py: 0.5rem;
          --ph-tag-icon: 0.85rem;

          position: relative;
          display: flex;
          align-items: center;
          min-height: 100vh;
          min-height: 100svh;
          overflow: hidden;
          isolation: isolate;
          padding-top: calc(var(--ph-pt) + env(safe-area-inset-top, 0px));
          padding-bottom: calc(var(--ph-pb) + env(safe-area-inset-bottom, 0px));
        }

        /* ── Background ── */
        .ph-bg-fade {
          position: absolute;
          inset-inline: 0;
          bottom: 0;
          height: 30%;
          z-index: -1;
          pointer-events: none;
          background: linear-gradient(180deg, transparent, var(--bg-primary));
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
          gap: 0.6rem;
          max-width: 100%;
          margin-bottom: var(--ph-badge-mb);
          padding: var(--ph-badge-py) var(--ph-badge-px) var(--ph-badge-py) calc(var(--ph-badge-px) - 0.1rem);
          border-radius: 9999px;
          transition: border-color 0.4s ease;
        }

        .ph-badge-text {
          white-space: nowrap;
          font-size: var(--ph-badge-fs);
          letter-spacing: 0.02em;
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
          font-size: clamp(2.1rem, 10vw, var(--ph-title-max));
          font-size: clamp(2.1rem, 11.5cqi, var(--ph-title-max));
          font-weight: 500;
          line-height: 1.02;
          letter-spacing: -0.055em;
        }

        .ph-line-mask {
          display: block;
          overflow: hidden;
          padding-bottom: 0.08em;
          margin-bottom: -0.04em;
        }

        .ph-line-inner {
          display: block;
          transform-origin: 0% 100%;
        }

        .ph-desc {
          max-width: var(--ph-desc-max);
          margin-top: var(--ph-desc-mt);
          font-size: var(--ph-desc-fs);
          line-height: 1.75;
        }

        .ph-desc strong {
          color: var(--text-primary);
          font-weight: 500;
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
          gap: 0.55rem;
          width: 100%;
          min-height: 2.875rem;
          padding: var(--ph-btn-py) var(--ph-btn-px);
          font-size: var(--ph-btn-fs);
        }

        .ph-btn-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 1.5rem;
          height: 1.5rem;
          margin-right: -0.5rem;
          border-radius: 9999px;
          background: rgba(11, 11, 13, 0.08);
          transition: transform 0.5s var(--ease-out-expo), background 0.4s ease;
        }

        @media (hover: hover) and (pointer: fine) {
          .ph-root .btn-primary:hover .ph-btn-icon {
            transform: rotate(45deg);
            background: rgba(11, 11, 13, 0.14);
          }
        }

        .ph-root .btn-primary:active .ph-btn-icon {
          transform: rotate(45deg);
        }

        /* ── Social links: 3 equal tiles on phones, pills from 480px ── */
        .ph-socials {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--ph-soc-gap);
          margin-top: var(--ph-soc-mt);
          padding-top: var(--ph-soc-pt);
          border-top: 1px solid var(--border);
        }

        .ph-soc-label {
          display: none;
        }

        .ph-soc {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          min-height: 3.6rem;
          padding: 0.6rem 0.25rem;
          border-radius: 0.9rem;
          border: 1px solid var(--border);
          background: rgba(237, 234, 228, 0.025);
          color: var(--text-secondary);
          font-size: var(--ph-soc-fs);
          font-weight: 500;
          transition:
            color 0.35s ease,
            border-color 0.35s ease,
            background 0.35s ease,
            transform 0.5s var(--ease-out-expo);
        }

        .ph-soc > svg {
          flex-shrink: 0;
          width: var(--ph-soc-icon);
          height: var(--ph-soc-icon);
          transition: transform 0.5s var(--ease-out-expo);
        }

        @media (hover: hover) and (pointer: fine) {
          .ph-soc:hover {
            color: var(--accent);
            border-color: var(--border-hover);
            background: var(--accent-muted);
            transform: translateY(-0.2rem);
          }

          .ph-soc:hover > svg {
            transform: scale(1.1);
          }
        }

        /* tap = hover on mobile */
        .ph-soc:active,
        .ph-soc:focus-visible {
          color: var(--accent);
          border-color: var(--border-hover);
          background: var(--accent-muted);
          transform: scale(0.97);
        }

        /* ── Stage: a square that everything inside is sized from ── */
        .ph-stage {
          display: flex;
          justify-content: center;
          width: 100%;
          min-width: 0;
        }

        .ph-stack {
          position: relative;
          flex-shrink: 0;
          width: min(100%, var(--ph-stage-max));
          aspect-ratio: 1;
          container-type: inline-size;
          border-radius: 9999px;
          cursor: pointer;
          -webkit-user-select: none;
          user-select: none;
        }

        .ph-eclipse {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          background: var(--bg-primary);
          box-shadow:
            -14px -9px 50px #FF7A59,
            -40px -18px 130px #8B4DFF,
            inset 6px 4px 24px rgba(255, 180, 154, 0.3);
          animation: eclipse-breathe 9s ease-in-out infinite alternate;
        }

        .ph-who {
          position: absolute;
          top: 7.5%;
          left: 0;
          width: 71.6%;
          text-align: center;
        }

        .ph-who-name {
          color: var(--text-primary);
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: clamp(1rem, 4cqi, 1.5rem);
          line-height: 1.3;
        }

        .ph-who-role {
          font-size: clamp(0.75rem, 2.4cqi, 0.9rem);
          line-height: 1.4;
        }

        /* A zero-height row at the vertical centre of each layer */
        .ph-layer {
          position: absolute;
          left: 0;
          width: 100%;
          height: 0;
          transition: transform 0.7s var(--ease-out-expo);
        }

        .ph-stack.is-open .ph-layer { transform: translateY(var(--shift)); }

        .ph-float {
          position: relative;
          animation: ph-bob 6s ease-in-out infinite;
        }

        /* A square turned 45° and squashed = an isometric slab */
        .ph-slab {
          position: absolute;
          left: 17.5%;
          top: -18.3cqi;
          width: 36.6cqi;
          height: 36.6cqi;
          border-radius: 15%;
          border: 2px solid var(--c);
          background: linear-gradient(135deg, var(--c), #1a1029 75%);
          box-shadow:
            3cqi 3cqi 0 #07040c,
            0 0 50px color-mix(in srgb, var(--c) 40%, transparent);
          transform: scaleY(0.5) rotate(45deg);
        }

        .ph-lead {
          position: absolute;
          left: 62.5%;
          top: 0;
          width: 5%;
          height: 1px;
          background: var(--c);
        }

        .ph-label {
          position: absolute;
          left: 70%;
          top: 0;
          translate: 0 -50%;
          white-space: nowrap;
        }

        .ph-label strong {
          display: block;
          color: var(--text-primary);
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: clamp(0.9rem, 3.7cqi, 1.4rem);
          line-height: 1.2;
        }

        .ph-label small {
          display: block;
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: clamp(0.55rem, 1.7cqi, 0.65rem);
          letter-spacing: 0.25em;
          text-transform: uppercase;
        }

        .ph-motto {
          position: absolute;
          top: 81%;
          left: 0;
          width: 100%;
          text-align: center;
        }

        .ph-motto span {
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: clamp(0.55rem, 1.7cqi, 0.65rem);
          letter-spacing: 0.3em;
          text-transform: uppercase;
        }

        .ph-motto p { font-size: clamp(0.72rem, 2.3cqi, 0.85rem); }

        /* ── Floating tags ── */
        .ph-tag {
          position: absolute;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: var(--ph-tag-py) var(--ph-tag-px);
          border-radius: 9999px;
          border: 1px solid rgba(176, 124, 255, 0.5);
          background: var(--bg-elevated);
          box-shadow: 0 0 24px rgba(139, 77, 255, 0.4);
          color: var(--text-primary);
          font-size: var(--ph-tag-fs);
          font-weight: 700;
          white-space: nowrap;
        }

        .ph-tag-icon {
          width: var(--ph-tag-icon);
          height: var(--ph-tag-icon);
          color: var(--accent);
        }

        .ph-tag--a { top: 23%; left: 2%; }
        .ph-tag--b { top: 72%; left: 8%; }

        @keyframes ph-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-1.2cqi); }
        }

        /* ── Scroll indicator: only where there is room ── */
        .ph-scroll {
          display: none;
          position: absolute;
          bottom: 2rem;
          left: 50%;
          z-index: 10;
          translate: -50% 0;
          align-items: center;
          gap: 0.875rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.64rem;
          letter-spacing: 0.2em;
          transition: color 0.35s ease;
        }

        .ph-scroll-track {
          position: relative;
          width: 1px;
          height: 2.5rem;
          overflow: hidden;
          background: var(--border-strong);
        }

        .ph-scroll-thumb {
          position: absolute;
          left: 0;
          top: 0;
          width: 1px;
          height: 40%;
          background: var(--accent);
        }

        @media (hover: hover) and (pointer: fine) {
          .ph-scroll:hover { color: var(--accent); }
        }

        .ph-scroll:active { color: var(--accent); }

        /* ══════════ Responsive scale ══════════ */

        /* ≥ 400px: large phones */
        @media (min-width: 400px) {
          .ph-root {
            --ph-badge-fs: 0.7rem;
            --ph-role-fs: 0.7rem;
            --ph-title-max: 3.9rem;
            --ph-desc-fs: 0.98rem;
            --ph-btn-px: 1.25rem;
            --ph-btn-fs: 0.88rem;
            --ph-soc-fs: 0.78rem;
          }
        }

        /* ≥ 480px: socials become pills, bigger card */
        @media (min-width: 480px) {
          .ph-root {
            --ph-pt: 7rem;
            --ph-gap: 3.25rem;
            --ph-badge-fs: 0.72rem;
            --ph-title-max: 4.1rem;
            --ph-desc-fs: 1rem;
            --ph-btn-px: 1.5rem;
            --ph-soc-fs: 0.84rem;
            --ph-soc-icon: 1.1rem;
          }

          .ph-socials {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
          }

          .ph-soc {
            flex-direction: row;
            gap: 0.55rem;
            min-height: 2.6rem;
            padding: 0.55rem 1.05rem;
            border-radius: 9999px;
          }
        }

        /* ≥ 640px: tablets (portrait). Bigger type, buttons keep natural width */
        @media (min-width: 640px) {
          .ph-root {
            --ph-pt: 7.5rem;
            --ph-pb: 5rem;
            --ph-badge-px: 1rem;
            --ph-badge-mb: 1.75rem;
            --ph-badge-fs: 0.75rem;
            --ph-role-fs: 0.74rem;
            --ph-role-mb: 1.35rem;
            --ph-title-max: 4.75rem;
            --ph-desc-fs: 1.0625rem;
            --ph-desc-mt: 1.5rem;
            --ph-cta-mt: 2.25rem;
            --ph-cta-gap: 0.75rem;
            --ph-btn-px: 1.6rem;
            --ph-btn-fs: 0.92rem;
            --ph-soc-mt: 2.25rem;
            --ph-soc-pt: 1.75rem;
            --ph-soc-fs: 0.88rem;
            --ph-soc-icon: 1.15rem;
            --ph-tag-fs: 0.78rem;
            --ph-tag-px: 0.9rem;
            --ph-tag-py: 0.55rem;
            --ph-tag-icon: 0.95rem;
          }

          .ph-mag { flex: 0 0 auto; }
          .ph-root .ph-btn { width: auto; }

          .ph-soc-label {
            display: inline-block;
            margin-right: 0.75rem;
            color: var(--text-muted);
            font-family: var(--font-mono);
            font-size: 0.68rem;
            letter-spacing: 0.18em;
            text-transform: uppercase;
          }

        }

        /* ≥ 768px */
        @media (min-width: 768px) {
          .ph-root {
            --ph-pt: 8rem;
            --ph-gap: 3.75rem;
            --ph-desc-max: 35rem;
            --ph-title-max: 5rem;
          }
        }

        /* ≥ 1024px: laptops. Text left, code window right */
        @media (min-width: 1024px) {
          .ph-root {
            --ph-pb: 6.5rem;
            --ph-gap: 4rem;
            --ph-title-max: 5rem;
            --ph-desc-max: 31rem;
            --ph-btn-fs: 0.94rem;
            --ph-cta-mt: 2.25rem;
            --ph-soc-mt: 2.5rem;
            --ph-soc-pt: 2rem;
            --ph-soc-fs: 0.86rem;
            --ph-stage-max: 33rem;
          }

          .ph-grid {
            grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
          }

          .ph-soc { padding-left: 1.15rem; padding-right: 1.15rem; }
        }

        /* Scroll hint only when the screen is tall enough to hold it */
        @media (min-width: 1024px) and (min-height: 720px) {
          .ph-scroll { display: flex; }
        }

        /* ≥ 1280px: desktops / 14" laptops */
        @media (min-width: 1280px) {
          .ph-root {
            --ph-gap: 5rem;
            --ph-badge-fs: 0.76rem;
            --ph-role-fs: 0.76rem;
            --ph-title-max: 5.4rem;
            --ph-desc-fs: 1.0625rem;
            --ph-stage-max: 37.5rem;
          }
        }

        /* ≥ 1536px: large monitors */
        @media (min-width: 1536px) {
          .ph-root {
            --ph-pt: 9rem;
            --ph-pb: 7rem;
            --ph-gap: 6rem;
            --ph-badge-fs: 0.8rem;
            --ph-role-fs: 0.8rem;
            --ph-title-max: 6rem;
            --ph-desc-fs: 1.125rem;
            --ph-desc-max: 35rem;
            --ph-btn-px: 1.9rem;
            --ph-btn-py: 0.9rem;
            --ph-btn-fs: 1rem;
            --ph-soc-fs: 0.92rem;
            --ph-tag-fs: 0.86rem;
            --ph-tag-icon: 1.05rem;
            --ph-stage-max: 42rem;
          }
        }

        /* ≥ 1920px: ultra-wide */
        @media (min-width: 1920px) {
          .ph-root {
            --ph-title-max: 6.5rem;
            --ph-desc-fs: 1.1875rem;
            --ph-stage-max: 46rem;
          }
        }

        /* ── Short laptop screens (1366×768, 1280×720, 1280×800) ── */
        @media (min-width: 1024px) and (max-height: 820px) {
          .ph-root {
            --ph-pt: 6.25rem;
            --ph-pb: 3.5rem;
            --ph-badge-mb: 1.25rem;
            --ph-role-mb: 1rem;
            --ph-title-max: 4.5rem;
            --ph-desc-mt: 1.15rem;
            --ph-cta-mt: 1.75rem;
            --ph-soc-mt: 1.75rem;
            --ph-soc-pt: 1.5rem;
          }
        }

        /* ── Very short laptop viewports (browser with toolbars, ≤ 680px tall) ── */
        @media (min-width: 1024px) and (max-height: 680px) {
          .ph-root {
            --ph-pt: 5.75rem;
            --ph-pb: 2.5rem;
            --ph-badge-mb: 1rem;
            --ph-role-mb: 0.75rem;
            --ph-title-max: 4rem;
            --ph-desc-mt: 1rem;
            --ph-desc-fs: 0.98rem;
            --ph-cta-mt: 1.5rem;
            --ph-soc-mt: 1.5rem;
            --ph-soc-pt: 1.25rem;
          }
        }

        /* The eclipse never grows taller than the laptop screen allows */
        @media (min-width: 1024px) {
          .ph-root .ph-stack {
            width: min(calc(100% + 2rem), var(--ph-stage-max), calc(100svh - 10.5rem));
          }
        }

        /* Phones: keep the tags clear of the text */
        @media (max-width: 480px) {
          .ph-root .ph-tag--a { top: 21%; left: -1%; }
          .ph-root .ph-tag--b { top: 69%; left: 0; }
          .ph-root .ph-motto { top: 82%; }
        }

        @media (max-width: 359px) {
          .ph-root .ph-tag--a { top: 26%; }
        }

        /* ── Very narrow phones ── */
        @media (max-width: 359px) {
          .ph-root {
            --ph-badge-px: 0.75rem;
            --ph-btn-px: 0.9rem;
            --ph-btn-fs: 0.8rem;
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
          .ph-root .ph-eclipse,
          .ph-root .ph-float { animation: none !important; }
          .ph-layer { transition: none; }
        }
      `}</style>

      <div className="ph-bg-fade" aria-hidden="true" />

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

              <span className="ph-badge-text font-mono text-ink">
                Available for opportunities
              </span>
            </div>
          </motion.div>

          {/* Typed role */}
          <motion.div variants={fadeUpV} className="ph-role-wrap">
            <span className="ph-role section-label caret" aria-live="polite">
              {typed}
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="ph-title">
            <span className="ph-line-mask">
              <motion.span className="ph-line-inner" variants={maskLineV}>
                <span className="text-ink">Building modern</span>
              </motion.span>
            </span>

            <span className="ph-line-mask">
              <motion.span className="ph-line-inner" variants={maskLineV}>
                <span className="text-ink">web </span>
                <span className="gradient-text">experiences.</span>
              </motion.span>
            </span>
          </h1>

          {/* Description */}
          <motion.p variants={fadeUpV} className="ph-desc">
            Hi, I&apos;m <strong>Adil Abdullah</strong>. I build modern web
            applications using the MERN stack, combining clean interfaces with
            functional backend systems.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={fadeUpV} className="ph-cta">
            <Magnetic className="ph-mag">
              <a href="#projects" className="btn btn-primary ph-btn">
                Explore My Work
                <span className="ph-btn-icon" aria-hidden="true">
                  <ArrowUpRight className="size-[0.95rem]" />
                </span>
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
            <span className="ph-soc-label">Elsewhere</span>

            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="ph-soc"
                {...(social.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {social.icon}
                {social.label}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* =========================================
            RIGHT: STACK LAYERS IN THE ECLIPSE
        ========================================= */}

        <div className="ph-stage">
          <StackLayers ready={ready} />
        </div>
      </div>

      {/* =========================================
          SCROLL INDICATOR
      ========================================= */}

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: reduce ? 0 : 2, duration: reduce ? 0.01 : 1 }}
        className="ph-scroll"
      >
        <span>SCROLL</span>

        <span className="ph-scroll-track" aria-hidden="true">
          <motion.span
            className="ph-scroll-thumb"
            animate={reduce ? undefined : { y: ["-100%", "250%"] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: [0.65, 0, 0.35, 1],
            }}
          />
        </span>

        <ArrowDown className="size-3" aria-hidden="true" />
      </motion.a>
    </section>
  );
}

export default Hero;