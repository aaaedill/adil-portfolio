import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { GraduationCap, X, Download, Award, Eye } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

const certificateUrl = "/degree-certificate.png";

const focusAreas = [
  "Programming Fundamentals",
  "Software Concepts",
  "Practical Applications",
];

/* =========================================
   ANIMATION VARIANTS
========================================= */

/* =========================================
   ANIMATION VARIANTS
========================================= */

const headingContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const wordVariant = {
  hidden: { y: "110%", opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

/* Reduced-motion versions: fade only */
const fade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.01 } },
};

const headingWords = [
  { t: "My" },
  { t: "learning" },
  { t: "foundation.", accent: true },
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
   DEGREE CERTIFICATE POPUP
   (rendered in <body>, so it has its own scoped CSS variables)
========================================= */

function CertificateModal({ open, onClose }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);

    // lock <html> as well as <body>: iOS Safari ignores body-only locks
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="degree-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.01 : 0.35 }}
          onClick={onClose}
          className="pe-overlay"
        >
          <style>{`
            .pe-overlay {
              /* modal scale (overridden per breakpoint below) */
              --pm-pad: 0.75rem;          /* gap between dialog and screen edge */
              --pm-dpad: 0.75rem;         /* dialog inner padding */
              --pm-gap: 0.75rem;
              --pm-btn-h: 2.75rem;
              --pm-r: 1rem;
              --pm-pt: max(var(--pm-pad), env(safe-area-inset-top, 0px));
              --pm-pb: max(var(--pm-pad), env(safe-area-inset-bottom, 0px));
              --pm-chrome: calc(
                var(--pm-pt) + var(--pm-pb) + (2 * var(--pm-dpad)) +
                var(--pm-btn-h) + var(--pm-gap)
              );

              position: fixed;
              inset: 0;
              z-index: 150;
              display: flex;
              align-items: center;
              justify-content: center;
              padding:
                var(--pm-pt)
                max(var(--pm-pad), env(safe-area-inset-right, 0px))
                var(--pm-pb)
                max(var(--pm-pad), env(safe-area-inset-left, 0px));
              background: rgba(0, 0, 0, 0.85);
              -webkit-backdrop-filter: blur(12px);
              backdrop-filter: blur(12px);
            }

            .pe-dialog {
              position: relative;
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: var(--pm-gap);
              max-width: min(100%, 68.75rem);
              padding: var(--pm-dpad);
              border-radius: var(--pm-r);
            }

            .pe-dialog-img {
              display: block;
              width: auto;
              max-width: 100%;
              max-height: calc(100dvh - var(--pm-chrome));
              border-radius: 0.5rem;
              object-fit: contain;
            }

            .pe-overlay .pe-dl {
              width: 100%;
              min-height: var(--pm-btn-h);
              justify-content: center;
              font-size: 0.85rem;
            }

            /* close button: always at least 44px */
            .pe-close {
              position: absolute;
              top: calc(var(--pm-dpad) + 0.5rem);
              right: calc(var(--pm-dpad) + 0.5rem);
              z-index: 10;
              display: flex;
              align-items: center;
              justify-content: center;
              width: 2.75rem;
              height: 2.75rem;
              border-radius: 9999px;
            }

            @media (min-width: 640px) {
              .pe-overlay {
                --pm-pad: 1.5rem;
                --pm-dpad: 1rem;
                --pm-gap: 1rem;
                --pm-r: 1.25rem;
              }

              .pe-overlay .pe-dl {
                width: auto;
                padding-left: 1.75rem;
                padding-right: 1.75rem;
              }
            }

            @media (min-width: 1024px) {
              .pe-overlay { --pm-pad: 2rem; }
            }

            /* short landscape phones: smaller chrome so the image keeps room */
            @media (max-height: 500px) and (orientation: landscape) {
              .pe-overlay {
                --pm-pad: 0.5rem;
                --pm-dpad: 0.5rem;
                --pm-gap: 0.5rem;
                --pm-btn-h: 2.5rem;
              }
            }
          `}</style>

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Degree Certificate"
            initial={
              reduce
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.8, y: 60, rotateX: 18 }
            }
            animate={
              reduce
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0, rotateX: 0 }
            }
            exit={
              reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 40 }
            }
            transition={
              reduce
                ? { duration: 0.01 }
                : { type: "spring", stiffness: 140, damping: 20 }
            }
            style={{ transformPerspective: 1200 }}
            onClick={(e) => e.stopPropagation()}
            className="pe-dialog border border-accent/20 bg-[#191125] shadow-[0_40px_120px_rgba(0,0,0,0.7),0_0_80px_rgba(176,124,255,0.18)]"
          >
            <motion.button
              type="button"
              onClick={onClose}
              aria-label="Close degree certificate"
              initial={reduce ? { opacity: 0 } : { scale: 0, rotate: -90 }}
              animate={reduce ? { opacity: 1 } : { scale: 1, rotate: 0 }}
              transition={
                reduce
                  ? { duration: 0.01 }
                  : { delay: 0.3, type: "spring", stiffness: 220, damping: 14 }
              }
              className="pe-close border border-white/20 bg-black/70 text-white transition-colors duration-300 hover:rotate-90 hover:border-accent hover:text-accent"
            >
              <X className="size-5" />
            </motion.button>

            <motion.img
              src={certificateUrl}
              alt="Adil Abdullah Degree Certificate"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: reduce ? 0 : 0.15,
                duration: reduce ? 0.01 : 0.7,
                ease: EASE,
              }}
              className="pe-dialog-img"
            />

            <motion.a
              href={certificateUrl}
              download="Adil-Abdullah-Degree-Certificate.png"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduce ? 0 : 0.4,
                duration: reduce ? 0.01 : 0.6,
                ease: EASE,
              }}
              className="btn btn-primary pe-dl"
            >
              <Download className="size-4" />
              Download Certificate
            </motion.a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

/* =========================================
   EDUCATION SECTION — degree card with the
   focus areas as numbered modules underneath
========================================= */

function Education() {
  const [showCertificate, setShowCertificate] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section id="education" className="section ed-root">
      <style>{`
        .ed-root { text-align: left; }

        .ed-heading {
          margin: 1rem 0 1.25rem;
          font-size: clamp(1.75rem, 7.5vw, 4.25rem);
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.05em;
        }

        .ed-card,
        .ed-module {
          border: 1px solid rgba(255, 255, 255, 0.09);
          background: #191125;
        }

        .ed-card {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          align-items: center;
          gap: 1.25rem;
          padding: 1.25rem;
          border-radius: 1.5rem;
        }

        .ed-info { min-width: 0; }

        .ed-meta { display: flex; align-items: center; gap: 0.875rem; }

        .ed-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.75rem;
          height: 2.75rem;
          border: 1px solid rgba(176, 124, 255, 0.35);
          border-radius: 0.875rem;
          background: rgba(176, 124, 255, 0.12);
          color: #b07cff;
        }

        .ed-badge {
          font-family: "JetBrains Mono", monospace;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: #b07cff;
        }

        .ed-title {
          margin-top: 0.875rem;
          font-size: clamp(1.2rem, 3vw, 1.9rem);
          font-weight: 600;
          line-height: 1.3;
          letter-spacing: -0.02em;
        }

        .ed-desc {
          max-width: 40rem;
          margin-top: 0.625rem;
          font-size: 0.82rem;
          line-height: 1.75;
        }

        .ed-root .ed-btn { margin-top: 1rem; }

        .ed-thumb {
          position: relative;
          display: block;
          width: 100%;
          max-width: 22rem;
          margin: 0 auto;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 0.75rem;
          background: #0d0814;
          cursor: pointer;
          transition: border-color 0.4s ease;
        }

        .ed-thumb:hover { border-color: rgba(176, 124, 255, 0.7); }

        .ed-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          transition: transform 0.7s ease;
        }

        .ed-thumb:hover img { transform: scale(1.06); }

        /* hidden blur + "View" that appears on hover or keyboard focus */
        .ed-veil {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(13, 8, 20, 0.45);
          -webkit-backdrop-filter: blur(6px);
          backdrop-filter: blur(6px);
          opacity: 0;
          transition: opacity 0.35s ease;
        }

        .ed-view {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.25rem;
          border-radius: 9999px;
          background: linear-gradient(90deg, #ff8a65, #b07cff);
          color: #160b1f;
          font-size: 0.85rem;
          font-weight: 700;
          transform: translateY(0.75rem);
          transition: transform 0.35s ease;
        }

        .ed-thumb:hover .ed-veil,
        .ed-thumb:focus-visible .ed-veil,
        .ed-thumb:active .ed-veil { opacity: 1; }

        .ed-thumb:hover .ed-view,
        .ed-thumb:focus-visible .ed-view,
        .ed-thumb:active .ed-view { transform: none; }

        .ed-modules {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 0.5rem;
          margin: 0.75rem 0 0;
          padding: 0;
          list-style: none;
        }

        .ed-module {
          display: flex;
          align-items: center;
          gap: 0.875rem;
          padding: 0.8rem 1rem;
          border-top: 2px solid #b07cff;
          border-radius: 1rem;
        }

        .ed-num {
          font-family: "JetBrains Mono", monospace;
          font-size: 0.7rem;
          color: #ff8a65;
        }

        .ed-area {
          font-family: Sora, sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          color: #f6effa;
        }

        @media (min-width: 640px) {
          .ed-heading { margin-bottom: 2rem; }
          .ed-card { padding: 2rem; }
          .ed-desc { font-size: 0.95rem; }
          .ed-title { margin-top: 1.25rem; }
          .ed-root .ed-btn { margin-top: 1.5rem; }
        }

        @media (min-width: 768px) {
          .ed-modules { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.875rem; margin-top: 0.875rem; }
          .ed-module { flex-direction: column; align-items: flex-start; gap: 0.5rem; padding: 1.25rem; }
          .ed-area { font-size: 0.95rem; }
        }

        @media (min-width: 1024px) {
          .ed-card { grid-template-columns: minmax(0, 1fr) 20rem; gap: 3rem; padding: 2.25rem; }
        }
      `}</style>

      <div className="container">
        <Reveal>
          <p className="section-label">05 / EDUCATION</p>
        </Reveal>

        {/* HEADING: word by word */}
        <motion.h2
          variants={headingContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="ed-heading"
        >
          {headingWords.map((w, i) => (
            <span
              key={i}
              className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom"
            >
              <motion.span
                variants={reduce ? fade : wordVariant}
                className={`inline-block ${w.accent ? "gradient-text" : ""}`}
              >
                {w.t}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <Reveal className="ed-card">
          <div className="ed-info">
            <div className="ed-meta">
              <span className="ed-icon">
                <GraduationCap className="size-6" />
              </span>
              <span className="ed-badge">DEGREE</span>
            </div>

            <h3 className="ed-title">BVoc Software Development</h3>

            <p className="ed-desc">
              Studying software development with a focus on programming
              fundamentals, software concepts, and building practical
              applications.
            </p>

            <button
              type="button"
              onClick={() => setShowCertificate(true)}
              className="btn btn-primary ed-btn"
            >
              <Eye className="size-[1.125rem]" />
              View Degree Certificate
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowCertificate(true)}
            aria-label="Open degree certificate"
            className="ed-thumb"
          >
              {imageFailed ? (
                <span className="flex h-full w-full items-center justify-center text-accent/60">
                  <Award className="size-14" />
                </span>
              ) : (
                <img
                  src={certificateUrl}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageFailed(true)}
                />
              )}
              <span className="ed-veil" aria-hidden="true">
                <span className="ed-view">
                  <Eye className="size-4" />
                  View
                </span>
              </span>
          </button>
        </Reveal>

        <ul className="ed-modules">
          {focusAreas.map((area, i) => (
            <li key={area}>
              <Reveal delay={i * 0.1} className="ed-module">
                <span className="ed-num">0{i + 1}</span>
                <span className="ed-area">{area}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <CertificateModal
        open={showCertificate}
        onClose={() => setShowCertificate(false)}
      />
    </section>
  );
}

export default Education;