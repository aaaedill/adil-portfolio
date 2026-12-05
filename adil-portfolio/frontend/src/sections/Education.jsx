import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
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

const cardContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.25 } },
};

const rise = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const iconPop = {
  hidden: { opacity: 0, scale: 0, rotate: 120 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 180, damping: 14 },
  },
};

const maskUp = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 1, ease: EASE } },
};

const slideIn = {
  hidden: { opacity: 0, x: -70, rotate: -5 },
  show: { opacity: 1, x: 0, rotate: 0, transition: { duration: 1.1, ease: EASE } },
};

const tagPop = {
  hidden: { opacity: 0, scale: 0.6, y: 16 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 200, damping: 16 },
  },
};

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
   3D TILT (follows the mouse)
   Mouse only: on touch screens a tap used to leave the
   thumbnail stuck at a tilted angle.
========================================= */

function Tilt({ children, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 160,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), {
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
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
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
            className="pe-dialog border border-accent/20 bg-[#111318] shadow-[0_40px_120px_rgba(0,0,0,0.7),0_0_80px_rgba(163,230,53,0.08)]"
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
   EDUCATION SECTION
========================================= */

function Education() {
  const [showCertificate, setShowCertificate] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const reduce = useReducedMotion();

  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;

    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const v = (full, reduced = fade) => (reduce ? reduced : full);

  return (
    <section id="education" className="section pe-root">
      <style>{`
        .pe-root {
          /* responsive scale (overridden per breakpoint below) */
          --pe-head-mt: 1.25rem;
          --pe-h2-mb: 2rem;
          --pe-h2-max: 3.5rem;

          --pe-card-pad: 1.25rem;
          --pe-card-gap: 1.5rem;          /* certificate ↔ info */
          --pe-cert-col: 15rem;           /* certificate column (≥768px) */
          --pe-cert-max: 20rem;           /* certificate width when stacked */

          --pe-icon: 3rem;
          --pe-icon-svg: 1.5rem;
          --pe-badge-fs: 0.7rem;
          --pe-meta-mb: 1.25rem;
          --pe-title-max: 1.65rem;
          --pe-title-mb: 1rem;
          --pe-desc-fs: 0.95rem;
          --pe-desc-mb: 1.25rem;
          --pe-tags-mb: 1.5rem;
        }

        .pe-root .container { min-width: 0; }

        .pe-h2 {
          margin-top: var(--pe-head-mt);
          margin-bottom: var(--pe-h2-mb);
          font-size: clamp(2rem, 9vw, var(--pe-h2-max));
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.06em;
        }

        .pe-card { padding: var(--pe-card-pad); }

        /* ── Phones/tablets: stacked (info first). ≥768px: certificate left, info right ── */
        .pe-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          align-items: center;
          gap: var(--pe-card-gap);
        }

        .pe-cert-wrap {
          order: 2;
          min-width: 0;
        }

        .pe-cert-float {
          width: 100%;
          max-width: var(--pe-cert-max);
          margin: 0 auto;
        }

        .pe-thumb {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          border-radius: 0.75rem;
        }

        .pe-info {
          order: 1;
          min-width: 0;
          /* lets the title size itself from the real column width */
          container-type: inline-size;
        }

        .pe-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.75rem 1rem;
          margin-bottom: var(--pe-meta-mb);
        }

        .pe-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: var(--pe-icon);
          height: var(--pe-icon);
          border-radius: 0.75rem;
        }

        .pe-icon > svg {
          width: var(--pe-icon-svg);
          height: var(--pe-icon-svg);
        }

        .pe-badge {
          font-size: var(--pe-badge-fs);
          letter-spacing: 0.18em;
        }

        .pe-title {
          margin-bottom: var(--pe-title-mb);
          font-size: clamp(1.4rem, 6.5vw, var(--pe-title-max));
          font-size: clamp(1.4rem, 7cqi, var(--pe-title-max));
          line-height: 1.3;
          letter-spacing: -0.02em;
        }

        .pe-desc {
          max-width: 40rem;
          margin-bottom: var(--pe-desc-mb);
          font-size: var(--pe-desc-fs);
          line-height: 1.9;
        }

        .pe-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: var(--pe-tags-mb);
        }

        /* button: full width on phones, natural width from 640px */
        .pe-root .pe-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 2.75rem;
        }

        /* ══════════ Responsive scale ══════════ */

        /* ≥ 480px */
        @media (min-width: 480px) {
          .pe-root {
            --pe-head-mt: 1.375rem;
            --pe-h2-mb: 2.25rem;
            --pe-h2-max: 3.75rem;
            --pe-card-pad: 1.5rem;
            --pe-title-max: 1.75rem;
            --pe-desc-fs: 1rem;
          }
        }

        /* ≥ 640px: tablets (portrait) */
        @media (min-width: 640px) {
          .pe-root {
            --pe-head-mt: 1.5rem;
            --pe-h2-mb: 3rem;
            --pe-h2-max: 4.25rem;
            --pe-card-pad: 2rem;
            --pe-card-gap: 2rem;
            --pe-cert-max: 24rem;
            --pe-icon: 3.5rem;
            --pe-icon-svg: 1.75rem;
            --pe-badge-fs: 0.74rem;
            --pe-meta-mb: 1.5rem;
            --pe-title-max: 1.9rem;
            --pe-desc-fs: 1.0625rem;
            --pe-desc-mb: 1.5rem;
            --pe-tags-mb: 2rem;
          }

          .pe-root .pe-btn { width: auto; }
        }

        /* ≥ 768px: certificate on the left, info on the right */
        @media (min-width: 768px) {
          .pe-root {
            --pe-h2-mb: 3.5rem;
            --pe-card-pad: 2.25rem;
            --pe-card-gap: 2.5rem;
            --pe-title-max: 1.8rem;
            --pe-desc-fs: 1rem;
          }

          .pe-grid {
            grid-template-columns: var(--pe-cert-col) minmax(0, 1fr);
          }

          .pe-cert-wrap { order: 1; }
          .pe-info { order: 2; }
          .pe-cert-float { max-width: none; }
        }

        /* ≥ 1024px: laptops */
        @media (min-width: 1024px) {
          .pe-root {
            --pe-h2-max: 4.4rem;
            --pe-card-pad: 2.5rem;
            --pe-card-gap: 3.5rem;
            --pe-cert-col: 20rem;
            --pe-title-max: 2.1rem;
            --pe-desc-fs: 1.0625rem;
          }
        }

        /* ≥ 1280px: desktops */
        @media (min-width: 1280px) {
          .pe-root {
            --pe-card-pad: 2.75rem;
            --pe-card-gap: 4rem;
            --pe-cert-col: 22rem;
            --pe-title-max: 2.2rem;
          }
        }

        /* ≥ 1536px: large monitors */
        @media (min-width: 1536px) {
          .pe-root {
            --pe-h2-max: 4.8rem;
            --pe-card-pad: 3rem;
            --pe-card-gap: 4.5rem;
            --pe-cert-col: 26rem;
            --pe-icon: 4rem;
            --pe-icon-svg: 2rem;
            --pe-badge-fs: 0.8rem;
            --pe-title-max: 2.4rem;
            --pe-desc-fs: 1.125rem;
          }
        }

        /* ≥ 1920px: ultra-wide */
        @media (min-width: 1920px) {
          .pe-root {
            --pe-h2-max: 5.2rem;
            --pe-cert-col: 28rem;
            --pe-title-max: 2.6rem;
          }
        }

        /* ── Very narrow phones ── */
        @media (max-width: 359px) {
          .pe-root { --pe-card-pad: 1.125rem; }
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
          className="pe-h2"
        >
          {headingWords.map((w, i) => (
            <span
              key={i}
              className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom"
            >
              <motion.span
                variants={v(wordVariant)}
                className={`inline-block ${w.accent ? "gradient-text" : ""}`}
              >
                {w.t}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        {/* CARD */}
        <motion.div
          initial={
            reduce ? { opacity: 0 } : { opacity: 0, y: 70, scale: 0.97 }
          }
          whileInView={
            reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
          }
          viewport={{ once: true, margin: "-80px" }}
          transition={reduce ? { duration: 0.01 } : { duration: 1.1, ease: EASE }}
        >
          <div onPointerMove={onMove} className="pe-card card-premium">
            <motion.div
              variants={cardContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="pe-grid relative z-10"
            >
              {/* CERTIFICATE THUMBNAIL: slides in, floats, tilts */}
              <motion.div variants={v(slideIn)} className="pe-cert-wrap">
                <motion.div
                  animate={reduce ? undefined : { y: [0, -9, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="pe-cert-float"
                >
                  <Tilt>
                    <button
                      type="button"
                      onClick={() => setShowCertificate(true)}
                      aria-label="Open degree certificate"
                      className="pe-thumb group/thumb border border-white/10 bg-[#0D0F13] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] transition-colors duration-500 hover:border-accent/60"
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
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/thumb:scale-105"
                        />
                      )}

                      <span className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover/thumb:opacity-100">
                        <span className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-heading text-[0.85rem] font-semibold text-[#08090B]">
                          <Eye className="size-4" />
                          View
                        </span>
                      </span>
                    </button>
                  </Tilt>
                </motion.div>
              </motion.div>

              {/* INFO */}
              <div className="pe-info">
                <div className="pe-meta">
                  <motion.span
                    variants={v(iconPop)}
                    className="pe-icon border border-accent/30 bg-accent/10 text-accent"
                  >
                    <GraduationCap />
                  </motion.span>

                  <motion.span
                    variants={v(rise)}
                    className="pe-badge font-mono font-semibold text-accent"
                  >
                    DEGREE
                  </motion.span>
                </div>

                <h3 className="pe-title font-semibold">
                  <span className="block overflow-hidden pb-[0.1em]">
                    <motion.span variants={v(maskUp)} className="block">
                      BVoc Software Development
                    </motion.span>
                  </span>
                </h3>

                <motion.p variants={v(rise)} className="pe-desc">
                  Studying software development with a focus on programming
                  fundamentals, software concepts, and building practical
                  applications.
                </motion.p>

                <div className="pe-tags">
                  {focusAreas.map((area) => (
                    <motion.span
                      key={area}
                      variants={v(tagPop)}
                      className="tag"
                    >
                      {area}
                    </motion.span>
                  ))}
                </div>

                <motion.div variants={v(rise)}>
                  <button
                    type="button"
                    onClick={() => setShowCertificate(true)}
                    className="btn btn-primary pe-btn"
                  >
                    <Eye className="size-[1.125rem]" />
                    View Degree Certificate
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <CertificateModal
        open={showCertificate}
        onClose={() => setShowCertificate(false)}
      />
    </section>
  );
}

export default Education;