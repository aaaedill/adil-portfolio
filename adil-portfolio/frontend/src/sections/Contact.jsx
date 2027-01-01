import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import emailjs from "@emailjs/browser";
import { Mail, ArrowUpRight, Copy, Check } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

const EMAIL = "adilabd1313@gmail.com";
const MAX_MESSAGE = 3000;
const COOLDOWN_MS = 30000; // wait 30s between messages (stops accidental double sends)

// EmailJS (can be overridden with VITE_EMAILJS_* variables in a .env file)
const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_075t5tf";
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_nj9eqbc";
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "o-Fx91cv8ZOEaQczV";

/* shared field label + counter sizes (never below 12px) */
const labelClass =
  "block text-[length:max(0.8rem,12px)] font-medium text-ink-soft transition-colors group-focus-within:text-accent 2xl:text-[0.95rem]";


/* =========================================
   ANIMATION VARIANTS
========================================= */

const headingContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const maskLine = {
  hidden: { y: "115%" },
  show: { y: 0, transition: { duration: 1.1, ease: EASE } },
};

const formContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const fieldRise = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const statusStyles = {
  success: "border-accent/30 bg-accent/10 text-accent",
  warning: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  error: "border-red-400/30 bg-red-400/10 text-red-300",
};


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


function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("");
  const [messageLength, setMessageLength] = useState(0);
  const [copied, setCopied] = useState(false);

  const lastSentAt = useRef(0);

  /* ---------- copy email ---------- */

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };

  /* ---------- submit using EmailJS ---------- */

  const handleContactSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    if (!name || !email || !message) {
      setStatusType("error");
      setStatusMessage("Please complete all fields before sending.");
      return;
    }

    if (Date.now() - lastSentAt.current < COOLDOWN_MS) {
      setStatusType("warning");
      setStatusMessage(
        "Your message was just sent. Please wait a few seconds before sending another."
      );
      return;
    }

    const templateParams = {
      name,
      email,
      subject: `Portfolio enquiry from ${name}`,
      message,
    };

    setIsSubmitting(true);
    setStatusMessage("");
    setStatusType("");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      lastSentAt.current = Date.now();

      setStatusType("success");
      setStatusMessage(
        "Your message has been sent successfully! Thank you for reaching out. I'll get back to you soon."
      );

      form.reset();
      setMessageLength(0);
    } catch (error) {
      console.error("EmailJS contact form error:", error);

      setStatusType("error");

      setStatusMessage(
        error?.text ||
          error?.message ||
          "Sorry, your message couldn't be sent. Please try again or email me directly at adilabd1313@gmail.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section ct-root">
      <style>{`
        .ct-root { text-align: left; }

        .ct-top { text-align: center; }
        .ct-top .section-label { justify-content: center; }

        .ct-heading {
          margin: 1rem 0 0.75rem;
          font-size: clamp(1.75rem, 7.5vw, 4.25rem);
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.05em;
        }

        .ct-lead {
          max-width: 34rem;
          margin: 0 auto;
          font-size: 0.85rem;
          line-height: 1.8;
        }

        .ct-body { max-width: 56rem; margin: 1.5rem auto 0; }

        /* phones: email across the top, GitHub + LinkedIn side by side */
        .ct-tiles {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.5rem;
        }

        .ct-tile {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          min-width: 0;
          padding: 0.875rem;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 1.25rem;
          background: #191125;
          transition: border-color 0.3s ease, transform 0.3s ease;
        }

        .ct-tile:hover { border-color: rgba(176, 124, 255, 0.6); transform: translateY(-3px); }

        .ct-tile--mail { grid-column: span 2; }

        .ct-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.25rem;
          height: 2.25rem;
          margin-bottom: 0.625rem;
          border-radius: 0.75rem;
          background: rgba(176, 124, 255, 0.14);
          color: #b07cff;
        }

        .ct-small {
          font-family: "JetBrains Mono", monospace;
          font-size: 0.62rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #8a7f99;
        }

        .ct-name {
          max-width: 100%;
          margin-top: 0.25rem;
          font-family: Sora, sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          color: #f6effa;
          overflow-wrap: anywhere;
        }

        .ct-open,
        .ct-copy {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          margin-top: auto;
          padding-top: 0.5rem;
          font-size: 0.78rem;
          color: #ff8a65;
        }

        .ct-copy { min-height: 2.25rem; cursor: pointer; }

        .ct-root .ct-form {
          margin-top: 0.5rem;
          padding: 1.125rem;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 1.5rem;
          background: #191125;
        }

        @media (min-width: 640px) {
          .ct-lead { font-size: 1rem; }
          .ct-body { margin-top: 2rem; }
          .ct-tile { padding: 1.375rem; }
          .ct-name { font-size: 0.95rem; }
          .ct-root .ct-form { padding: 2rem; }
        }

        /* tablet and up: three tiles in one row */
        @media (min-width: 768px) {
          .ct-tiles { grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr) minmax(0, 1fr); gap: 0.875rem; }
          .ct-tile--mail { grid-column: auto; }
          .ct-root .ct-form { margin-top: 0.875rem; }
        }
      `}</style>

      <div className="container">
        <div className="ct-top">
          <Reveal>
            <p className="section-label">06 / GET IN TOUCH</p>
          </Reveal>

          <motion.h2
            variants={headingContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="ct-heading"
          >
            <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span className="inline-block" variants={maskLine}>
                Have a project
              </motion.span>
            </span>{" "}
            <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span className="inline-block" variants={maskLine}>
                in <span className="gradient-text">mind?</span>
              </motion.span>
            </span>
          </motion.h2>

          <Reveal delay={0.15}>
            <p className="ct-lead">
              I&apos;m always interested in learning, collaborating, and
              exploring new opportunities. Feel free to send me a message.
            </p>
          </Reveal>
        </div>

        <div className="ct-body">
          <Reveal delay={0.2} className="ct-tiles">
            <div className="ct-tile ct-tile--mail">
              <span className="ct-icon">
                <Mail className="size-5" />
              </span>
              <span className="ct-small">Email me</span>
              <a className="ct-name" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <button type="button" onClick={copyEmail} className="ct-copy" aria-label="Copy email address">
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <a className="ct-tile" href="https://github.com/aaaedill" target="_blank" rel="noopener noreferrer">
              <span className="ct-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.26 3.17 1.72.1-.72.39-1.2.71-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.14-2.97-.11-.28-.5-1.4.11-2.92 0 0 .93-.3 3.05 1.13a10.6 10.6 0 0 1 5.55 0c2.12-1.43 3.05-1.13 3.05-1.13.61 1.52.22 2.64.11 2.92.71.77 1.14 1.76 1.14 2.97 0 4.27-2.61 5.21-5.09 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </span>
              <span className="ct-small">Code</span>
              <span className="ct-name">GitHub</span>
              <span className="ct-open">
                Open <ArrowUpRight className="size-3.5" />
              </span>
            </a>

            <a className="ct-tile" href="https://www.linkedin.com/in/adil-abdullah-5a7482386" target="_blank" rel="noopener noreferrer">
              <span className="ct-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
                  <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.1 18.9H5.2V9.6h2.9ZM6.65 8.33a1.68 1.68 0 1 1 .02-3.36 1.68 1.68 0 0 1-.02 3.36ZM18.9 18.9H16v-4.52c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.6h-2.9V9.6h2.78v1.27h.04a3.05 3.05 0 0 1 2.74-1.5c2.93 0 3.47 1.93 3.47 4.44Z" />
                </svg>
              </span>
              <span className="ct-small">Connect</span>
              <span className="ct-name">LinkedIn</span>
              <span className="ct-open">
                Open <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          </Reveal>

          <motion.form
            onSubmit={handleContactSubmit}
            variants={formContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            className="ct-form"
          >
            {/* name + email: side by side on tablets and wide desktops, stacked otherwise */}
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <motion.div variants={fieldRise} className="group">
                <label htmlFor="name" className={`${labelClass} mb-2.5`}>
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  maxLength="100"
                  autoComplete="name"
                  required
                  className="input-premium"
                />
              </motion.div>

              <motion.div variants={fieldRise} className="group">
                <label htmlFor="email" className={`${labelClass} mb-2.5`}>
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  maxLength="150"
                  autoComplete="email"
                  required
                  className="input-premium"
                />
              </motion.div>
            </div>

            <motion.div
              variants={fieldRise}
              className="group mb-5 mt-4 sm:mb-6 sm:mt-5"
            >
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <label
                  htmlFor="message"
                  className={labelClass}
                >
                  Your Message
                </label>
                <span className="font-mono text-[length:max(0.65rem,10.5px)] text-ink-mute 2xl:text-[0.8rem]">
                  {messageLength}/{MAX_MESSAGE}
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about your project..."
                maxLength={MAX_MESSAGE}
                required
                onChange={(e) => setMessageLength(e.target.value.length)}
                className="input-premium min-h-[8rem] resize-y sm:min-h-[10rem]"
              />
            </motion.div>

            <motion.div variants={fieldRise}>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary w-full sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#160b1f]/30 border-t-[#160b1f]" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowUpRight className="size-[1.125rem]" />
                  </>
                )}
              </button>
            </motion.div>

            <AnimatePresence>
              {statusMessage && (
                <motion.div
                  key={statusMessage}
                  initial={{ opacity: 0, y: 14, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  role="status"
                  aria-live="polite"
                  className="overflow-hidden"
                >
                  <div
                    className={`mt-5 flex items-start gap-3 rounded-xl border px-4 py-3 text-[length:max(0.85rem,12.5px)] leading-[1.7] sm:mt-6 2xl:px-5 2xl:py-4 2xl:text-[1rem] ${
                      statusStyles[statusType] || statusStyles.error
                    }`}
                  >
                    <motion.span
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        delay: 0.15,
                        type: "spring",
                        stiffness: 240,
                        damping: 14,
                      }}
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[0.7rem] font-bold"
                    >
                      {statusType === "success" ? <Check className="size-3" /> : "!"}
                    </motion.span>
                    <span className="min-w-0">{statusMessage}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;