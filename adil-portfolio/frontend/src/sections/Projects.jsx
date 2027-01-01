import React, { useState } from "react";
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
   PREVIEW (your screenshot, or a simple
   placeholder when image is "" or fails)
========================================= */

function Preview({ project }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="pp-preview">
      <div className="pp-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="pp-url">
          {project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.app
        </span>
      </div>

      <div className="pp-shot">
        {project.image && !failed ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="pp-placeholder" aria-hidden="true">
            {project.number}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================
   PROJECTS SECTION — list on the left,
   selected project on the right
========================================= */

function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section id="projects" className="section pj-root">
      <style>{`
        .pj-root { text-align: left; }

        .pj-head {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 0.25rem 1.5rem;
          margin-top: 1rem;
        }

        .pj-h2 {
          font-size: clamp(2rem, 8vw, 4.25rem);
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.05em;
        }

        .pj-count { padding-bottom: 0.4rem; font-size: 0.7rem; letter-spacing: 0.1em; }

        .pj-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          align-items: start;
          gap: 0.875rem;
          margin-top: 1.5rem;
        }

        /* phones: three number buttons in a row */
        .pj-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.5rem; }

        .pj-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.875rem;
          min-height: 2.75rem;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 9999px;
          text-align: left;
          cursor: pointer;
          transition: background-color 0.3s ease, border-color 0.3s ease;
        }

        .pj-row:hover { border-color: rgba(176, 124, 255, 0.5); }
        .pj-row.is-on { background: #221833; border-color: rgba(176, 124, 255, 0.6); }

        .pj-num { font-family: "JetBrains Mono", monospace; font-size: 0.75rem; color: #8a7f99; }
        .is-on .pj-num { color: #ff8a65; }

        .pj-row-text { display: none; }

        .pj-stage {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          min-width: 0;
          padding: 0.875rem;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 1.5rem;
          background: #191125;
        }

        .pj-panel {
          grid-area: 1 / 1;
          min-width: 0;
          visibility: hidden;
          opacity: 0;
          transition: opacity 0.35s ease, visibility 0.35s;
        }

        .pj-panel.is-on { visibility: visible; opacity: 1; }

        .pj-info { margin-top: 0.875rem; }

        .pj-title {
          margin-top: 0.4rem;
          font-size: clamp(1.2rem, 5vw, 1.9rem);
          font-weight: 600;
          line-height: 1.25;
          letter-spacing: -0.03em;
        }

        .pp-cat {
          font-family: "JetBrains Mono", monospace;
          font-size: 0.62rem;
          letter-spacing: 0.1em;
          color: #b07cff;
        }

        .pp-desc {
          margin-top: 0.5rem;
          font-size: 0.82rem;
          line-height: 1.65;
        }

        .pp-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.375rem;
          margin-top: 0.75rem;
        }

        .pj-root .pp-tags .tag {
          padding: 0.2rem 0.6rem;
          font-size: 0.66rem;
        }

        .pp-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        .pj-root .pp-btn {
          flex: 1 1 auto;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          min-height: 2.75rem;
          padding-inline: 0.875rem;
          font-size: 0.8rem;
        }

        .pp-preview {
          display: flex;
          flex-direction: column;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0.875rem;
          background: #0d0814;
        }

        .pp-bar {
          display: flex;
          flex: none;
          align-items: center;
          gap: 0.375rem;
          height: 1.75rem;
          padding: 0 0.75rem;
          background: #221833;
        }

        .pp-bar i {
          width: 0.45rem;
          height: 0.45rem;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.22);
        }

        .pp-url {
          display: none;
          margin: 0 auto;
          font-family: "JetBrains Mono", monospace;
          font-size: 0.6rem;
          color: #8a7f99;
        }

        .pp-shot { position: relative; flex: 1; min-height: 0; overflow: hidden; }

        .pp-shot img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          transition: transform 0.7s ease;
        }

        .pj-panel:hover .pp-shot img { transform: scale(1.04); }

        .pp-placeholder {
          display: flex;
          position: absolute;
          inset: 0;
          align-items: center;
          justify-content: center;
          font-family: Sora, sans-serif;
          font-size: 4rem;
          font-weight: 600;
          color: rgba(176, 124, 255, 0.35);
          background: radial-gradient(circle at 20% 10%, rgba(255, 138, 101, 0.2), transparent 55%),
                      radial-gradient(circle at 90% 90%, rgba(176, 124, 255, 0.25), transparent 55%);
        }

        .pp-more { display: flex; justify-content: center; margin-top: 2rem; }

        .pp-more a {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          min-height: 2.75rem;
          font-size: 0.95rem;
        }

        .pp-more-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.25rem;
          height: 2.25rem;
          border-radius: 9999px;
        }

        @media (min-width: 640px) {
          .pj-stage { padding: 1.25rem; }
          .pp-url { display: block; }
          .pp-cat { font-size: 0.68rem; }
          .pp-desc { font-size: 0.95rem; }
          .pj-root .pp-tags .tag { padding: 0.3rem 0.75rem; font-size: 0.72rem; }
          .pj-root .pp-btn { flex: 0 0 auto; padding-inline: 1.25rem; font-size: 0.875rem; }
          .pj-info { margin-top: 1.25rem; }
        }

        /* laptops: named list beside the stage */
        @media (min-width: 1024px) {
          .pj-layout { grid-template-columns: 19rem minmax(0, 1fr); gap: 1.75rem; margin-top: 2rem; }
          .pj-list { display: flex; flex-direction: column; }
          .pj-row { justify-content: flex-start; align-items: flex-start; padding: 1.1rem 1rem; border-radius: 1.25rem; }
          .pj-row-text { display: block; min-width: 0; }
          .pj-row-title { display: block; font-family: Sora, sans-serif; font-weight: 600; font-size: 0.95rem; line-height: 1.4; }
          .pj-row-cat { display: block; margin-top: 0.4rem; font-family: "JetBrains Mono", monospace; font-size: 0.6rem; letter-spacing: 0.1em; color: #b07cff; }
          .pp-preview { aspect-ratio: auto; height: clamp(14rem, calc(100vh - 26rem), 24rem); }
        }

        @media (min-width: 1536px) {
          .pj-layout { grid-template-columns: 23rem minmax(0, 1fr); gap: 2.5rem; }
          .pp-preview { height: clamp(20rem, calc(100vh - 28rem), 30rem); }
        }
      `}</style>

      <div className="container">
        <Reveal>
          <p className="section-label">03 / SELECTED PROJECTS</p>
        </Reveal>

        <Reveal delay={0.1} className="pj-head">
          <h2 className="pj-h2">
            Things I&apos;ve <span className="gradient-text">built.</span>
          </h2>

          <span className="pj-count font-mono text-ink-mute">
            {String(projects.length).padStart(2, "0")} PROJECTS
          </span>
        </Reveal>

        <Reveal className="pj-layout">
          {/* selector */}
          <div className="pj-list">
            {projects.map((project, i) => (
              <button
                key={project.number}
                type="button"
                className={`pj-row ${i === active ? "is-on" : ""}`}
                aria-pressed={i === active}
                aria-label={`Show ${project.title}`}
                onClick={() => setActive(i)}
              >
                <span className="pj-num">{project.number}</span>
                <span className="pj-row-text">
                  <span className="pj-row-title">{project.title}</span>
                  <span className="pj-row-cat">{project.category}</span>
                </span>
              </button>
            ))}
          </div>

          {/* stage: every project sits in the same spot, so nothing jumps */}
          <div className="pj-stage">
            {projects.map((project, i) => (
              <article
                key={project.number}
                className={`pj-panel ${i === active ? "is-on" : ""}`}
              >
                <Preview project={project} />

                <div className="pj-info">
                  <p className="pp-cat">{project.category}</p>

                  <h3 className="pj-title">{project.title}</h3>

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
                          <ExternalLink className="size-4" />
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
                          <Code2 className="size-4" />
                          Source Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal className="pp-more">
          <a
            href="https://github.com/aaaedill"
            target="_blank"
            rel="noopener noreferrer"
            className="group font-medium text-ink-soft transition-colors hover:text-accent"
          >
            More on my GitHub

            <span className="pp-more-arrow border border-white/15 transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-[#160b1f]">
              <ArrowUpRight className="size-4" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export default Projects;