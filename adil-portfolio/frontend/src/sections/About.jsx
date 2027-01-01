import React, { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";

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

/* One word of the headline: it lights up as the page scrolls */
function Word({ progress, range, accent, children }) {
  const reduce = useReducedMotion();
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <motion.span
      className="mr-[0.22em] inline-block pb-[0.08em]"
      style={{ opacity: reduce ? 1 : opacity }}
    >
      <span className={accent ? "gradient-text" : undefined}>{children}</span>
    </motion.span>
  );
}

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

const highlights = [
  {
    title: "Frontend",
    text: "Building clean, responsive and intuitive interfaces with React.",
    tags: ["React", "JavaScript", "Tailwind"],
    color: "#FF8A65",
  },
  {
    title: "Backend",
    text: "Creating functional APIs and server logic with Node.js and Express.js.",
    tags: ["Node.js", "Express.js", "REST APIs"],
    color: "#B07CFF",
  },
  {
    title: "Database",
    text: "Designing and managing data for full-stack apps with MongoDB.",
    tags: ["MongoDB", "Mongoose", "Data modelling"],
    color: "#8E6BEF",
  },
];

/* =========================================
   SKILL CARDS (a fanned hand of cards)
   Phones: a compact straight list.
   Tablets and up: fanned. Hover, tap or
   keyboard focus lifts a card to the front.
========================================= */

function SkillCard({ title, text, tags, color, index, active, setActive }) {
  const reduce = useReducedMotion();

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;

    const r = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 48 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={
        reduce
          ? { duration: 0.01 }
          : { duration: 0.8, delay: index * 0.14, ease: EASE }
      }
      className="pa-slot"
      style={{ zIndex: active ? 10 : index + 1 }}
    >
      <div
        tabIndex={0}
        onPointerMove={onMove}
        onPointerEnter={(e) => e.pointerType === "mouse" && setActive(index)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
        onPointerUp={(e) =>
          e.pointerType !== "mouse" &&
          setActive((current) => (current === index ? null : index))
        }
        onFocus={(e) =>
          e.currentTarget.matches(":focus-visible") && setActive(index)
        }
        onBlur={() => setActive(null)}
        className={`pa-card card-premium ${active ? "is-active" : ""}`}
        style={{ "--c": color }}
      >
        <span className="pa-num" aria-hidden="true">
          0{index + 1}
        </span>

        <div className="pa-card-main">
          <h3 className="pa-card-title">{title}</h3>
          <p className="pa-card-text">{text}</p>

          <div className="pa-tags">
            {tags.map((tag) => (
              <span key={tag} className="tag max-w-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* =========================================
   ABOUT SECTION
========================================= */

const CSS = `
  .pa-h2 {
    max-width: 68rem;
    margin-top: 1.5rem;
    font-size: clamp(2.1rem, 6vw, 5rem);
    line-height: 1.08;
    letter-spacing: -0.05em;
  }

  .pa-body {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    gap: 2.25rem;
    margin-top: 2rem;
  }

  .pa-copy { max-width: 42rem; }

  .pa-p {
    margin-bottom: 1rem;
    font-size: 0.95rem;
    line-height: 1.75;
  }

  .pa-link {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    min-height: 2.75rem;
    font-size: 0.92rem;
    font-weight: 700;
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

  /* ── Phones: small, compact cards ── */
  .pa-deck {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
    min-width: 0;
  }

  .pa-slot {
    position: relative;
    display: flex;
    min-width: 0;
  }

  .pa-root .pa-card {
    display: flex;
    gap: 0.75rem;
    width: 100%;
    padding: 0.9rem 1rem;
    border-radius: 1.1rem;
    border-color: color-mix(in srgb, var(--c) 40%, transparent);
    background: linear-gradient(160deg, #241837, #140d20 70%);
  }

  .pa-num {
    color: var(--c);
    font-family: var(--font-heading);
    font-size: 1.05rem;
    font-weight: 600;
    line-height: 1.35;
  }

  .pa-card-main {
    position: relative;
    min-width: 0;
  }

  .pa-card-title {
    margin-bottom: 0.2rem;
    font-size: 1.02rem;
  }

  .pa-card-text {
    font-size: 0.8rem;
    line-height: 1.55;
  }

  .pa-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
    margin-top: 0.55rem;
  }

  .pa-root .pa-tags .tag { padding: 0.18rem 0.55rem; }

  /* ── Tablets and up: the fan ── */
  @media (min-width: 640px) {
    .pa-p { font-size: 1rem; }

    .pa-deck {
      flex-direction: row;
      align-items: stretch;
      gap: 0;
      width: 100%;
      max-width: 46rem;
      margin-inline: auto;
      padding-block: 1.75rem;
    }

    .pa-slot {
      flex: 1 1 0;
      margin-left: -0.375rem;
    }

    .pa-slot:first-child { margin-left: 0; }

    .pa-root .pa-card {
      flex-direction: column;
      gap: 1.25rem;
      min-height: 20rem;
      padding: 1.4rem 1.15rem;
      border-radius: var(--radius-lg);
      box-shadow: -14px 18px 44px rgba(0, 0, 0, 0.55);
      transition:
        transform 0.55s var(--ease-out-expo),
        border-color 0.3s ease,
        box-shadow 0.4s ease;
    }

    .pa-slot:nth-child(1) .pa-card { transform: translateY(0.9rem) rotate(-6deg); }
    .pa-slot:nth-child(2) .pa-card { transform: translateY(-0.5rem); }
    .pa-slot:nth-child(3) .pa-card { transform: translateY(0.9rem) rotate(6deg); }

    .pa-root .pa-slot .pa-card.is-active {
      transform: translateY(-1.25rem) rotate(0deg) scale(1.07);
      border-color: var(--c);
      box-shadow:
        0 24px 50px rgba(0, 0, 0, 0.6),
        0 0 44px color-mix(in srgb, var(--c) 40%, transparent);
    }

    .pa-num { font-size: 2.75rem; line-height: 1; }
    .pa-card-title { margin-bottom: 0.5rem; font-size: 1.2rem; }
    .pa-card-text { font-size: 0.86rem; line-height: 1.7; }
    .pa-tags { margin-top: 0.9rem; }
  }

  /* ── Wide laptops: text left, fan right ── */
  @media (min-width: 1280px) {
    .pa-body {
      grid-template-columns: minmax(0, 0.72fr) minmax(0, 1fr);
      gap: 3rem;
      margin-top: 2.25rem;
    }

    .pa-deck { max-width: none; }
  }

  @media (min-width: 1280px) and (max-height: 820px) {
    .pa-h2 { margin-top: 1rem; font-size: 4.25rem; }
    .pa-body { margin-top: 1.5rem; }
    .pa-p { font-size: 0.94rem; line-height: 1.7; }
  }
`;

function About() {
  const headingRef = useRef(null);
  const [active, setActive] = useState(null);

  // 0 when the headline enters near the bottom, 1 by the time it is mid-screen
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ["start 0.9", "start 0.4"],
  });

  return (
    <section id="about" className="section pa-root">
      <style>{CSS}</style>

      <div className="container">
        {/* Section label */}
        <Reveal>
          <p className="section-label">01 / ABOUT ME</p>
        </Reveal>

        {/* HEADING */}
        <h2 ref={headingRef} className="pa-h2">
          {headingWords.map((w, i) => (
            <React.Fragment key={i}>
              <Word
                progress={scrollYProgress}
                range={[i / headingWords.length, (i + 1) / headingWords.length]}
                accent={w.accent}
              >
                {w.t}
              </Word>
            </React.Fragment>
          ))}
        </h2>

        <div className="pa-body">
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

                <span className="pa-link-arrow border border-accent/40 transition-all duration-300 group-hover:bg-accent group-hover:text-bg">
                  <ArrowUpRight className="size-[1.0625rem]" />
                </span>
              </a>
            </Reveal>
          </div>

          {/* SKILL CARDS */}
          <div className="pa-deck">
            {highlights.map((h, i) => (
              <SkillCard
                key={h.title}
                index={i}
                active={active === i}
                setActive={setActive}
                {...h}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;