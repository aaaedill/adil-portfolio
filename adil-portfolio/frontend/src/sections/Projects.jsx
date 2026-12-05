import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Code2, ExternalLink, ArrowUpRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

/* =========================================
   YOUR PROJECTS
   - code  : GitHub repo link (leave "" to hide button)
   - live  : deployed site link (leave "" to hide button)
   - image : screenshot path e.g. "/projects/fashion.png"
             (put the file in the /public folder).
             Leave "" to show the stylised preview instead.
========================================= */

const projects = [
  {
    number: "01",
    category: "FULL-STACK MERN APPLICATION",
    title: "SLOG — E-Commerce Platform",
    description:
      "A full-stack fashion e-commerce platform featuring product browsing, user authentication, shopping cart, wishlist, order management, secure payments, and an admin dashboard.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "JWT",
    ],
    code: "https://github.com/aaaedill/slog_ecommerce",
    live: "https://slog-ecommerce.vercel.app/",
    image: "/projects/fashion-website.png",
  },
  {
    number: "02",
    category: "FULL-STACK MOVIE & SERIES PLATFORM",
    title: "REELRUSH — Entertainment Discovery",
    description:
      "A movie and TV series discovery platform powered by the TMDB API, featuring trending content, industry-based browsing, search functionality, and detailed entertainment information.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "TMDB API",
      "Tailwind CSS",
    ],
    code: "https://github.com/aaaedill/REELRUSH",
    live: "https://reelrush-liard.vercel.app/",
    image: "/projects/reelrush.png",
  },
  {
    number: "03",
    category: "FULL-STACK DEVELOPER PORTFOLIO",
    title: "Personal Developer Portfolio",
    description:
      "A premium, responsive developer portfolio built to showcase my skills, featured projects, education, and development journey. Includes an Express.js backend with MongoDB integration and Nodemailer contact notifications, alongside a dedicated EmailJS-powered contact form.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Nodemailer",
      "EmailJS",
    ],
    code: "https://github.com/aaaedill/adil-portfolio",
    live: "https://adil-portfolio-topaz.vercel.app/",
    image: "/projects/portfolio.png",
  },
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
   PROJECT PREVIEW (screenshot or stylised)
========================================= */

function Preview({ project }) {
  return (
    <div className="pp-preview border border-white/10 bg-[#0D0F13] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
      {/* browser bar */}
      <div className="pp-bar border-b border-white/[0.07] bg-[#181B21]">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#EF4444]" />
          <span className="h-2 w-2 rounded-full bg-[#EAB308]" />
          <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
        </div>

        <div className="pp-url bg-white/[0.05] font-mono text-ink-mute">
          {project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.app
        </div>
      </div>

      {/* content */}
      <div className="pp-shot transition-transform duration-700 ease-out group-hover:scale-[1.04]">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <>
            <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-accent/30 blur-[70px]" />

            <div className="absolute -bottom-12 right-0 h-48 w-56 rounded-full bg-accent-deep/30 blur-[80px]" />

            <div className="absolute inset-0 grid-background opacity-60" />

            <span className="text-outline absolute right-5 top-3 font-heading text-[clamp(3.5rem,9vw,6rem)] font-bold leading-none tracking-tighter">
              {project.number}
            </span>

            <div className="absolute inset-x-6 bottom-6 space-y-3 sm:inset-x-8 sm:bottom-8">
              <div className="h-3 w-2/5 rounded-full bg-accent/70" />

              <div className="h-2 w-3/4 rounded-full bg-white/15" />

              <div className="h-2 w-1/2 rounded-full bg-white/10" />

              <div className="flex gap-2 pt-2">
                <div className="h-7 w-20 rounded-full bg-accent" />

                <div className="h-7 w-16 rounded-full border border-white/20" />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* =========================================
   PROJECT CARD
   Below 1024px: info on top, preview below (stacked).
   1024px and up: side by side, alternating sides.
========================================= */

function ProjectCard({ project, index }) {
  const flip = index % 2 === 1;
  const reduce = useReducedMotion();

  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;

    const r = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 60 }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={reduce ? { duration: 0.01 } : { duration: 1, ease: EASE }}
    >
      <div onPointerMove={onMove} className="pp-card card-premium group">
        <div className="pp-grid relative z-10">
          {/* INFO */}
          <div className={`pp-info ${flip ? "pp-info--flip" : ""}`}>
            <div className="pp-meta">
              <span className="pp-num font-mono font-medium text-accent">
                {project.number}
              </span>

              <span className="h-px w-8 bg-accent/40" />

              <span className="pp-cat font-mono font-medium tracking-[0.1em] text-accent">
                {project.category}
              </span>
            </div>

            <h3 className="pp-title font-semibold leading-[1.15] tracking-[-0.04em] transition-colors duration-300 group-hover:text-accent">
              {project.title}
            </h3>

            <p className="pp-desc">{project.description}</p>

            <div className="pp-tags">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            {(project.live || project.code) && (
              <div className="pp-actions">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live preview of ${project.title}`}
                    className="btn btn-primary pp-btn"
                  >
                    Live Demo
                    <ExternalLink className="size-[1.0625rem]" />
                  </a>
                )}

                {project.code && (
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Code repository for ${project.title}`}
                    className="btn btn-ghost pp-btn"
                  >
                    <Code2 className="size-[1.0625rem]" />
                    Source Code
                  </a>
                )}
              </div>
            )}
          </div>

          {/* VISUAL */}
          <div className={`pp-visual ${flip ? "pp-visual--flip" : ""}`}>
            <Preview project={project} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* =========================================
   PROJECTS SECTION
========================================= */

function Projects() {
  return (
    <section id="projects" className="section pp-root">
      <style>{`
        .pp-root {
          /* responsive scale (overridden per breakpoint below) */
          --pp-head-mt: 1.25rem;          /* label → heading row */
          --pp-list-mt: 2.5rem;           /* heading → first card */
          --pp-list-gap: 1.5rem;          /* between cards */
          --pp-more-mt: 2.5rem;
          --pp-more-fs: 0.95rem;
          --pp-h2-max: 3.5rem;
          --pp-count-fs: 0.72rem;

          /* card */
          --pp-card-pad: 1.25rem;
          --pp-card-gap: 1.5rem;          /* info ↔ preview */
          --pp-meta-mb: 1rem;
          --pp-num-fs: 1rem;
          --pp-cat-fs: 0.66rem;
          --pp-title-max: 1.9rem;
          --pp-title-mb: 0.75rem;
          --pp-desc-fs: 0.92rem;
          --pp-desc-mb: 1.5rem;
          --pp-actions-mt: 1.5rem;
          --pp-actions-gap: 0.75rem;

          /* preview */
          --pp-bar-h: 2.25rem;
          --pp-bar-px: 0.75rem;
          --pp-url-fs: 0.6rem;
        }

        .pp-root .container { min-width: 0; }

        /* ── Heading row ── */
        .pp-head {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: var(--pp-head-mt);
        }

        .pp-h2 {
          max-width: 46.875rem;
          font-size: clamp(2rem, 9vw, var(--pp-h2-max));
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.06em;
        }

        .pp-count {
          white-space: nowrap;
          font-size: var(--pp-count-fs);
          letter-spacing: 0.1em;
        }

        /* ── Card list ── */
        .pp-list {
          display: flex;
          flex-direction: column;
          gap: var(--pp-list-gap);
          margin-top: var(--pp-list-mt);
        }

        .pp-card { padding: var(--pp-card-pad); }

        .pp-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          align-items: center;
          gap: var(--pp-card-gap);
        }

        .pp-info {
          min-width: 0;
          /* lets the title size itself from the real column width */
          container-type: inline-size;
        }

        .pp-visual { min-width: 0; }

        .pp-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem 1rem;
          margin-bottom: var(--pp-meta-mb);
        }

        .pp-num { font-size: var(--pp-num-fs); }
        .pp-cat { font-size: var(--pp-cat-fs); }

        .pp-title {
          margin-bottom: var(--pp-title-mb);
          font-size: clamp(1.5rem, 6.5vw, var(--pp-title-max));
          font-size: clamp(1.5rem, 8.5cqi, var(--pp-title-max));
          overflow-wrap: anywhere;
        }

        .pp-desc {
          max-width: 35rem;
          margin-bottom: var(--pp-desc-mb);
          font-size: var(--pp-desc-fs);
          line-height: 1.9;
        }

        .pp-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        /* buttons share the row on phones, natural width from 640px */
        .pp-actions {
          display: flex;
          flex-wrap: wrap;
          gap: var(--pp-actions-gap);
          margin-top: var(--pp-actions-mt);
        }

        .pp-root .pp-btn {
          flex: 1 1 auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 2.75rem;
        }

        /* ── Preview ── */
        .pp-preview {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          border-radius: 0.75rem;
        }

        .pp-bar {
          position: relative;
          z-index: 20;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          height: var(--pp-bar-h);
          padding: 0 var(--pp-bar-px);
        }

        .pp-url {
          display: none;
          align-items: center;
          justify-content: center;
          width: 50%;
          height: 1.25rem;
          margin: 0 auto;
          border-radius: 9999px;
          font-size: var(--pp-url-fs);
          white-space: nowrap;
          overflow: hidden;
        }

        .pp-shot {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          top: var(--pp-bar-h);
          overflow: hidden;
        }

        /* ── "More on GitHub" ── */
        .pp-more {
          display: flex;
          justify-content: center;
          margin-top: var(--pp-more-mt);
        }

        .pp-more a {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          min-height: 2.75rem;
          font-size: var(--pp-more-fs);
        }

        .pp-more-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.25rem;
          height: 2.25rem;
          border-radius: 9999px;
        }

        /* ══════════ Responsive scale ══════════ */

        /* ≥ 480px */
        @media (min-width: 480px) {
          .pp-root {
            --pp-head-mt: 1.375rem;
            --pp-list-mt: 3rem;
            --pp-h2-max: 3.75rem;
            --pp-card-pad: 1.5rem;
            --pp-title-max: 2.1rem;
            --pp-desc-fs: 0.95rem;
            --pp-cat-fs: 0.68rem;
          }
        }

        /* ≥ 640px: tablets. Heading + count share a row, buttons natural width */
        @media (min-width: 640px) {
          .pp-root {
            --pp-head-mt: 1.5rem;
            --pp-list-mt: 3.5rem;
            --pp-list-gap: 2rem;
            --pp-more-mt: 3rem;
            --pp-h2-max: 4.25rem;
            --pp-card-pad: 2rem;
            --pp-card-gap: 2rem;
            --pp-meta-mb: 1.25rem;
            --pp-cat-fs: 0.7rem;
            --pp-title-max: 2.4rem;
            --pp-title-mb: 1rem;
            --pp-desc-fs: 1rem;
            --pp-desc-mb: 1.75rem;
            --pp-actions-mt: 2rem;
            --pp-actions-gap: 0.875rem;
            --pp-bar-h: 2.5rem;
            --pp-bar-px: 1rem;
          }

          .pp-head {
            flex-direction: row;
            align-items: flex-end;
            justify-content: space-between;
            gap: 1.5rem;
          }

          .pp-count { padding-bottom: 0.5rem; }

          .pp-root .pp-btn { flex: 0 0 auto; }

          .pp-url { display: flex; }
        }

        /* ≥ 768px */
        @media (min-width: 768px) {
          .pp-root {
            --pp-list-mt: 3.5rem;
            --pp-card-pad: 2.25rem;
            --pp-title-max: 2.5rem;
          }
        }

        /* ≥ 1024px: laptops. Info and preview side by side, alternating */
        @media (min-width: 1024px) {
          .pp-root {
            --pp-list-mt: 4rem;
            --pp-h2-max: 4.4rem;
            --pp-card-pad: 2.5rem;
            --pp-card-gap: 3.5rem;
            --pp-title-max: 2.4rem;
            --pp-desc-fs: 1.0625rem;
          }

          .pp-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .pp-info--flip { order: 2; }
          .pp-visual--flip { order: 1; }
        }

        /* ≥ 1280px: desktops */
        @media (min-width: 1280px) {
          .pp-root {
            --pp-list-gap: 2.5rem;
            --pp-card-pad: 2.75rem;
            --pp-card-gap: 4rem;
            --pp-title-max: 2.5rem;
          }
        }

        /* ≥ 1536px: large monitors */
        @media (min-width: 1536px) {
          .pp-root {
            --pp-list-mt: 4.5rem;
            --pp-list-gap: 3rem;
            --pp-h2-max: 4.8rem;
            --pp-card-pad: 3rem;
            --pp-card-gap: 5rem;
            --pp-num-fs: 1.125rem;
            --pp-cat-fs: 0.75rem;
            --pp-title-max: 2.75rem;
            --pp-desc-fs: 1.125rem;
            --pp-more-fs: 1rem;
            --pp-bar-h: 2.75rem;
          }
        }

        /* ≥ 1920px: ultra-wide */
        @media (min-width: 1920px) {
          .pp-root {
            --pp-h2-max: 5.2rem;
            --pp-title-max: 3rem;
          }
        }

        /* ── Very narrow phones ── */
        @media (max-width: 359px) {
          .pp-root {
            --pp-card-pad: 1.125rem;
            --pp-actions-gap: 0.5rem;
          }
        }
      `}</style>

      <div className="container">
        <Reveal>
          <p className="section-label">03 / SELECTED PROJECTS</p>
        </Reveal>

        <Reveal delay={0.1} className="pp-head">
          <h2 className="pp-h2">
            Things I&apos;ve <span className="gradient-text">built.</span>
          </h2>

          <span className="pp-count font-mono text-ink-mute">
            {String(projects.length).padStart(2, "0")} PROJECTS
          </span>
        </Reveal>

        <div className="pp-list">
          {projects.map((project, i) => (
            <ProjectCard key={project.number} project={project} index={i} />
          ))}
        </div>

        <Reveal className="pp-more">
          <a
            href="https://github.com/aaaedill"
            target="_blank"
            rel="noopener noreferrer"
            className="group font-medium text-ink-soft transition-colors hover:text-accent"
          >
            More on my GitHub

            <span className="pp-more-arrow border border-white/15 transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-[#08090B]">
              <ArrowUpRight className="size-4" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export default Projects;