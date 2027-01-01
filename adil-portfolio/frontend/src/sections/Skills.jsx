import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Globe, Terminal, Database, Layers } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

const CORAL = "#FF8A65";
const VIOLET = "#B07CFF";
const MINT = "#6FD6C4";
const IVORY = "#F6EFFA";

const skills = [
  { name: "HTML", symbol: "Ht", group: "Frontend", color: CORAL },
  { name: "CSS", symbol: "Cs", group: "Frontend", color: CORAL },
  { name: "JavaScript", symbol: "Js", group: "Frontend", color: CORAL },
  { name: "React", symbol: "Re", group: "Frontend", color: CORAL },
  { name: "Node.js", symbol: "No", group: "Backend", color: VIOLET },
  { name: "Express.js", symbol: "Ex", group: "Backend", color: VIOLET },
  { name: "MongoDB", symbol: "Mg", group: "Database", color: MINT },
];

const categories = [
  { icon: Globe, title: "Frontend", text: "HTML, CSS, JavaScript, React", color: CORAL },
  { icon: Terminal, title: "Backend", text: "Node.js, Express.js", color: VIOLET },
  { icon: Database, title: "Database", text: "MongoDB", color: MINT },
  { icon: Layers, title: "Development", text: "Full-Stack Application Development", color: IVORY },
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

function MarqueeRow({ reverse = false }) {
  // repeat the list so one group is always wider than the screen
  const items = [...skills, ...skills, ...skills];

  const group = (
    <div className="ps-group">
      {items.map((skill, i) => (
        <span key={`${skill.name}-${i}`} className="ps-word">
          {skill.name}
          <span className="ps-dot" style={{ background: skill.color }} />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee ps-line">
      <div
        className={`flex w-max hover:[animation-play-state:paused] ${
          reverse ? "animate-marquee-reverse opacity-30" : "animate-marquee"
        }`}
      >
        {group}
        {group}
      </div>
    </div>
  );
}

/* =========================================
   ELEMENT TILE
========================================= */

function Element({ name, symbol, color, index, state }) {
  const reduce = useReducedMotion();

  return (
    <motion.li
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, rotateX: -60 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={
        reduce ? { duration: 0.01 } : { duration: 0.7, delay: index * 0.07, ease: EASE }
      }
      className="min-w-0"
    >
      <div className={`ps-el ${state}`} style={{ "--c": color }}>
        <span className="ps-num">{String(index + 1).padStart(2, "0")}</span>
        <ArrowUpRight className="ps-arrow" aria-hidden="true" />
        <span className="ps-symbol" aria-hidden="true">{symbol}</span>
        <span className="ps-name">{name}</span>
      </div>
    </motion.li>
  );
}

/* =========================================
   SKILLS SECTION
   Hover or tap a category to light up its
   elements in the table.
========================================= */

const CSS = `
  .ps-h2 {
    max-width: 46rem;
    margin-top: 1rem;
    font-size: clamp(1.75rem, 7.5vw, 4.25rem);
    line-height: 1.1;
    letter-spacing: -0.05em;
  }

  .ps-intro {
    max-width: 34rem;
    margin-top: 0.75rem;
    font-size: 0.86rem;
    line-height: 1.65;
  }

  /* ── Marquee ── */
  .ps-marq { margin-top: 1.25rem; }
  .ps-root .ps-line { padding-block: 0.2rem; }

  .ps-group {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 1rem;
    padding-right: 1rem;
  }

  .ps-word {
    display: flex;
    align-items: center;
    gap: 1rem;
    white-space: nowrap;
    color: var(--text-primary);
    font-family: var(--font-heading);
    font-size: 0.95rem;
    font-weight: 600;
  }

  .ps-dot {
    width: 0.375rem;
    height: 0.375rem;
    border-radius: 9999px;
  }

  /* ── Element table: 4 across on phones ── */
  .ps-table {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.375rem;
    margin-top: 1.25rem;
    list-style: none;
    perspective: 900px;
  }

  .ps-el {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    height: 4.75rem;
    padding: 0.4rem;
    border-radius: 0.8rem;
    border: 1px solid color-mix(in srgb, var(--c) 45%, transparent);
    background: linear-gradient(160deg, color-mix(in srgb, var(--c) 16%, #150e20), #150e20 65%);
    transition:
      transform 0.4s var(--ease-out-expo),
      opacity 0.35s ease,
      border-color 0.35s ease,
      box-shadow 0.4s ease;
  }

  .ps-num {
    position: absolute;
    top: 0.3rem;
    left: 0.45rem;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-size: 0.55rem;
  }

  .ps-arrow {
    position: absolute;
    top: 0.35rem;
    right: 0.35rem;
    width: 0.7rem;
    height: 0.7rem;
    color: var(--c);
    transition: transform 0.4s var(--ease-out-expo);
  }

  .ps-symbol {
    color: var(--c);
    font-family: var(--font-heading);
    font-size: 1.5rem;
    font-weight: 600;
    line-height: 1.1;
  }

  .ps-name {
    overflow: hidden;
    color: var(--text-primary);
    font-size: 0.62rem;
    font-weight: 700;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (hover: hover) and (pointer: fine) {
    .ps-el:hover {
      transform: translateY(-0.5rem);
      border-color: var(--c);
      box-shadow: 0 16px 36px -10px color-mix(in srgb, var(--c) 55%, transparent);
    }

    .ps-el:hover .ps-arrow { transform: rotate(45deg); }
  }

  .ps-el:active,
  .ps-el.is-lit {
    border-color: var(--c);
    box-shadow: 0 0 26px -6px var(--c);
  }

  .ps-el.is-dim { opacity: 0.3; }

  /* ── Categories: 2 x 2 on phones ── */
  .ps-cats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.875rem 0.75rem;
    margin-top: 1.5rem;
  }

  .ps-cat {
    display: block;
    width: 100%;
    height: 100%;
    padding-top: 0.6rem;
    border-top: 2px solid var(--c);
    text-align: left;
    opacity: 0.9;
    transition: opacity 0.3s ease, transform 0.4s var(--ease-out-expo);
  }

  .ps-cat:hover,
  .ps-cat[aria-pressed="true"] { opacity: 1; }

  .ps-cat[aria-pressed="true"] { transform: translateY(-0.2rem); }

  .ps-cat svg {
    width: 1rem;
    height: 1rem;
    color: var(--c);
  }

  .ps-cat-title {
    display: block;
    margin-top: 0.3rem;
    color: var(--text-primary);
    font-family: var(--font-heading);
    font-size: 0.9rem;
    font-weight: 600;
  }

  .ps-cat-text {
    display: block;
    color: var(--text-secondary);
    font-size: 0.72rem;
    line-height: 1.5;
  }

  /* ── Tablets ── */
  @media (min-width: 640px) {
    .ps-intro { margin-top: 1.25rem; font-size: 1.0625rem; line-height: 1.75; }
    .ps-marq { margin-top: 2.5rem; }
    .ps-word { font-size: 1.25rem; }
    .ps-group, .ps-word { gap: 1.5rem; }
    .ps-group { padding-right: 1.5rem; }
    .ps-table { gap: 0.75rem; margin-top: 2rem; }
    .ps-el { height: 9.5rem; padding: 0.875rem; border-radius: 1.35rem; }
    .ps-num { top: 0.75rem; left: 0.875rem; font-size: 0.7rem; }
    .ps-arrow { top: 0.75rem; right: 0.75rem; width: 1rem; height: 1rem; }
    .ps-symbol { font-size: 3.25rem; }
    .ps-name { font-size: 0.85rem; }
    .ps-cats { gap: 1.5rem; margin-top: 2.5rem; }
    .ps-cat { padding-top: 0.9rem; }
    .ps-cat svg { width: 1.25rem; height: 1.25rem; }
    .ps-cat-title { font-size: 1.15rem; }
    .ps-cat-text { font-size: 0.85rem; }
  }

  /* ── Laptops: the whole table on one row ── */
  @media (min-width: 1024px) {
    .ps-table { grid-template-columns: repeat(7, minmax(0, 1fr)); }
    .ps-cats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    .ps-el { height: 10.75rem; }
  }

  /* Short laptop screens: fit the section on one screen */
  @media (min-width: 1024px) and (max-height: 820px) {
    .ps-root { padding-block: 4.5rem 3rem; }
    .ps-h2 { font-size: 3.25rem; }
    .ps-intro { margin-top: 0.75rem; font-size: 0.95rem; }
    .ps-marq { margin-top: 1.25rem; }
    .ps-table { margin-top: 1.25rem; }
    .ps-el { height: 8.5rem; }
    .ps-symbol { font-size: 2.75rem; }
    .ps-cats { margin-top: 1.75rem; }
  }
`;

function Skills() {
  // hovered (mouse) wins over selected (tap / keyboard)
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const focus = hovered ?? selected;

  const tileState = (group) => {
    if (!focus) return "";
    // "Development" is full-stack, so it lights up everything
    return focus === "Development" || focus === group ? "is-lit" : "is-dim";
  };

  return (
    <section id="skills" className="section ps-root">
      <style>{CSS}</style>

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
        <MarqueeRow reverse />
      </Reveal>

      <div className="container">
        {/* ELEMENT TABLE */}
        <ul className="ps-table">
          {skills.map((skill, i) => (
            <Element
              key={skill.name}
              index={i}
              state={tileState(skill.group)}
              {...skill}
            />
          ))}
        </ul>

        {/* CATEGORIES */}
        <Reveal className="ps-cats">
          {categories.map(({ icon: Icon, title, text, color }) => (
            <button
              key={title}
              type="button"
              className="ps-cat"
              style={{ "--c": color }}
              aria-pressed={selected === title}
              onClick={() => setSelected((c) => (c === title ? null : title))}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(title)}
              onPointerLeave={() => setHovered(null)}
            >
              <Icon aria-hidden="true" />
              <span className="ps-cat-title">{title}</span>
              <span className="ps-cat-text">{text}</span>
            </button>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default Skills;