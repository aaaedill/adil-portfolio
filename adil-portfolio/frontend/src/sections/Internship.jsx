import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { BriefcaseBusiness, X, Download, Award, Eye } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

const certificateUrl = "/internship-certificate.png";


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

const headingWords = [
  { t: "My" },
  { t: "professional" },
  { t: "journey.", accent: true },
];


/* =========================================
   REVEAL WRAPPER
========================================= */

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}


/* =========================================
   CERTIFICATE POPUP
========================================= */

function CertificateModal({ open, onClose }) {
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
          key="certificate-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
        >
          {/* Phones: height leaves room for the notch and the home bar.
              640px and up: same 94svh as before. */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Internship Certificate"
            initial={{ opacity: 0, scale: 0.8, y: 60, rotateX: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: "spring", stiffness: 140, damping: 20 }}
            style={{ transformPerspective: 1200 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[calc(100dvh_-_env(safe-area-inset-top,0px)_-_env(safe-area-inset-bottom,0px)_-_1.5rem)] max-w-[min(96vw,68.75rem)] flex-col items-center gap-3 rounded-2xl border border-accent/20 bg-[#191125] p-3 shadow-[0_40px_120px_rgba(0,0,0,0.7),0_0_80px_rgba(176,124,255,0.18)] sm:max-h-[94svh] sm:p-4"
          >
            {/* close button is always at least 44px so it is easy to tap */}
            <motion.button
              type="button"
              onClick={onClose}
              aria-label="Close certificate"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 220, damping: 14 }}
              className="absolute right-4 top-4 z-10 flex h-[max(2.5rem,44px)] w-[max(2.5rem,44px)] items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors duration-300 hover:rotate-90 hover:border-accent hover:text-accent"
            >
              <X className="size-5" />
            </motion.button>

            <motion.img
              src={certificateUrl}
              alt="Adil Abdullah Internship Certificate"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.7, ease: EASE }}
              className="block max-h-[calc(100dvh_-_env(safe-area-inset-top,0px)_-_env(safe-area-inset-bottom,0px)_-_8rem)] w-auto max-w-full rounded-lg object-contain sm:max-h-[calc(94svh-110px)]"
            />

            <motion.a
              href={certificateUrl}
              download="Adil-Abdullah-Internship-Certificate.png"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
              className="btn btn-primary w-full py-3! text-[0.85rem]! sm:w-auto"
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
   INTERNSHIP SECTION — ticket layout
   Phones: stub underneath. 768px and up: stub on the right.
========================================= */

function Internship() {
  const [showCertificate, setShowCertificate] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="internship" className="section tk-root">
      <style>{`
        .tk-root { text-align: left; }

        .tk-heading {
          margin: 1rem 0 1.25rem;
          font-size: clamp(1.75rem, 7.5vw, 4.25rem);
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.05em;
        }

        .tk-ticket {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 1.5rem;
          background: #191125;
        }

        .tk-main { min-width: 0; padding: 1.25rem; }

        .tk-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; }

        .tk-kind {
          font-family: "JetBrains Mono", monospace;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: #b07cff;
        }

        .tk-company {
          margin-top: 0.875rem;
          font-size: clamp(1.15rem, 2.6vw, 1.75rem);
          font-weight: 600;
          line-height: 1.3;
          letter-spacing: -0.02em;
          overflow-wrap: break-word;
        }

        .tk-desc {
          max-width: 40rem;
          margin-top: 0.625rem;
          font-size: 0.82rem;
          line-height: 1.75;
        }

        .tk-root .tk-btn { margin-top: 1rem; }

        /* tear-off stub with the certificate */
        .tk-stub {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 0.75rem;
          min-width: 0;
          padding: 1.25rem;
          border-top: 2px dashed rgba(255, 255, 255, 0.18);
        }

        .tk-stub::before,
        .tk-stub::after {
          content: "";
          position: absolute;
          top: -0.875rem;
          width: 1.75rem;
          height: 1.75rem;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 9999px;
          background: #0d0814;
        }

        .tk-stub::before { left: -0.875rem; }
        .tk-stub::after { right: -0.875rem; }

        .tk-thumb {
          position: relative;
          display: block;
          width: 100%;
          max-width: 20rem;
          margin: 0 auto;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 0.75rem;
          background: #0d0814;
          cursor: pointer;
          transition: border-color 0.4s ease;
        }

        .tk-thumb:hover { border-color: rgba(176, 124, 255, 0.7); }

        .tk-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          transition: transform 0.7s ease;
        }

        .tk-thumb:hover img { transform: scale(1.05); }

        /* hidden blur + "View" that appears on hover or keyboard focus */
        .tk-veil {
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

        .tk-view {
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

        .tk-thumb:hover .tk-veil,
        .tk-thumb:focus-visible .tk-veil,
        .tk-thumb:active .tk-veil { opacity: 1; }

        .tk-thumb:hover .tk-view,
        .tk-thumb:focus-visible .tk-view,
        .tk-thumb:active .tk-view { transform: none; }

        .tk-hint {
          text-align: center;
          font-family: "JetBrains Mono", monospace;
          font-size: 0.62rem;
          letter-spacing: 0.2em;
          color: #8a7f99;
        }

        @media (min-width: 640px) {
          .tk-heading { margin-bottom: 2rem; }
          .tk-main { padding: 2rem; }
          .tk-desc { font-size: 0.95rem; }
          .tk-company { margin-top: 1.25rem; }
          .tk-root .tk-btn { margin-top: 1.5rem; }
        }

        @media (min-width: 768px) {
          .tk-ticket { grid-template-columns: minmax(0, 1fr) 16rem; }
          .tk-stub {
            padding: 1.5rem;
            border-top: 0;
            border-left: 2px dashed rgba(255, 255, 255, 0.18);
          }
          .tk-stub::before,
          .tk-stub::after { left: -0.95rem; right: auto; }
          .tk-stub::before { top: -0.875rem; }
          .tk-stub::after { top: auto; bottom: -0.875rem; }
        }

        @media (min-width: 1024px) {
          .tk-ticket { grid-template-columns: minmax(0, 1fr) 22rem; }
          .tk-main { padding: 2.5rem; }
          .tk-stub { padding: 2rem; }
        }
      `}</style>

      <div className="container">
        <Reveal>
          <p className="section-label">04 / EXPERIENCE</p>
        </Reveal>

        {/* HEADING: word by word */}
        <motion.h2
          variants={headingContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="tk-heading"
        >
          {headingWords.map((w, i) => (
            <span
              key={i}
              className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom"
            >
              <motion.span
                variants={wordVariant}
                className={`inline-block ${w.accent ? "gradient-text" : ""}`}
              >
                {w.t}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <Reveal className="tk-ticket">
          <div className="tk-main">
            <div className="tk-meta">
              <span className="tk-kind">INTERNSHIP</span>
              <span className="tag">
                <Award className="size-[0.8125rem]" />
                Certified
              </span>
            </div>

            <h3 className="tk-company">CODEME HUB INTERNATIONAL PVT LTD</h3>

            <p className="tk-desc">
              Completed an internship at CODEME HUB INTERNATIONAL PVT LTD,
              gaining professional exposure and an opportunity to develop my
              knowledge in software development. The internship is supported by
              a certificate.
            </p>

            <button
              type="button"
              onClick={() => setShowCertificate(true)}
              className="btn btn-primary tk-btn"
            >
              <Eye className="size-[1.125rem]" />
              View Certificate
            </button>
          </div>

          <div className="tk-stub">
            <button
              type="button"
              onClick={() => setShowCertificate(true)}
              aria-label="Open internship certificate"
              className="tk-thumb"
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
              <span className="tk-veil" aria-hidden="true">
                <span className="tk-view">
                  <Eye className="size-4" />
                  View
                </span>
              </span>
            </button>

            <p className="tk-hint">TAP TO VIEW</p>
          </div>
        </Reveal>
      </div>

      <CertificateModal
        open={showCertificate}
        onClose={() => setShowCertificate(false)}
      />
    </section>
  );
}

export default Internship;