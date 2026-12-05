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

/*
  Social pills.
  < 480px : two equal tiles side by side (centred)
  480px+  : natural-width pills that wrap
  Sizes step up at sm (640), lg (1024) and 2xl (1536).
*/
const socialClass =
  "inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.06] px-3 py-3 text-[0.88rem] font-medium text-ink transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-[#08090B] min-[480px]:justify-start min-[480px]:px-4 min-[480px]:py-2.5 min-[480px]:text-[0.9rem] sm:gap-3 sm:px-5 sm:py-3 2xl:px-6 2xl:py-3.5 2xl:text-[1rem]";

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


/* =========================================
   CONTACT SECTION

   Layout map
   < 640px     : single column, compact, full-width button
   640-1023px  : single column, wider form; name + email share a row
   1024px+     : text (sticky) and form side by side; name/email stack again
   1280px+     : name + email share a row again, wider gaps
   1536px+     : larger type, wider card, roomier padding
========================================= */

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
    <section id="contact" className="section relative overflow-hidden">
      {/* glow blobs (never wider than the screen, bigger on large screens) */}
      <div className="aurora">
        <div
          className="aurora-blob lime"
          style={{
            width: "clamp(16rem, 70vw, 40rem)",
            height: "clamp(16rem, 70vw, 40rem)",
            top: "5%",
            right: "-12%",
          }}
        />
        <div
          className="aurora-blob deep"
          style={{
            width: "clamp(14rem, 60vw, 32rem)",
            height: "clamp(14rem, 60vw, 32rem)",
            bottom: "-10%",
            left: "-10%",
          }}
        />
      </div>

      <div className="container relative z-10">
        <Reveal>
          <p className="section-label">06 / GET IN TOUCH</p>
        </Reveal>

        <div className="mt-8 grid items-start gap-10 sm:mt-10 sm:gap-12 lg:mt-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14 xl:gap-20 2xl:mt-16 2xl:gap-28">
          {/* =========================================
              LEFT (sticks while the form scrolls on laptops and up)
          ========================================= */}

          <div className="min-w-0 lg:sticky lg:top-28">
            <motion.h2
              variants={headingContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="mb-5 text-[clamp(2rem,9.5vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.055em] sm:mb-6 sm:text-[clamp(2.9rem,7.5vw,4rem)] md:mb-7 lg:text-[clamp(2.7rem,4.4vw,3.9rem)] xl:text-[4.4rem] 2xl:mb-9 2xl:text-[5.25rem]"
            >
              <span className="block overflow-hidden pb-[0.1em]">
                <motion.span className="block" variants={maskLine}>
                  Have a project
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.14em]">
                <motion.span className="block" variants={maskLine}>
                  in <span className="gradient-text">mind?</span>
                </motion.span>
              </span>
            </motion.h2>

            <Reveal delay={0.15}>
              <p className="mb-7 max-w-[28rem] text-[length:max(0.95rem,13px)] leading-[1.9] sm:mb-8 sm:max-w-[32rem] sm:text-[1rem] md:mb-9 xl:max-w-[34rem] xl:text-[1.05rem] 2xl:max-w-[38rem] 2xl:text-[1.15rem]">
                I&apos;m always interested in learning, collaborating, and
                exploring new opportunities. Feel free to send me a message.
              </p>
            </Reveal>

            {/* email card */}
            <Reveal delay={0.25}>
              <div className="glass flex w-full max-w-[30rem] items-center gap-3 rounded-2xl p-3 sm:gap-4 sm:pr-4 xl:max-w-[34rem] xl:p-4 2xl:max-w-[38rem]">
                <a
                  href={`mailto:${EMAIL}`}
                  className="group flex min-w-0 flex-1 items-center gap-3 sm:gap-4"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-[#08090B] sm:size-12 2xl:size-14">
                    <Mail className="size-5 2xl:size-6" />
                  </span>

                  <span className="min-w-0">
                    <span className="block font-mono text-[length:max(0.65rem,10px)] uppercase tracking-[0.14em] text-ink-mute 2xl:text-[0.75rem]">
                      Email me
                    </span>
                    <span className="block break-all text-[0.9rem] text-ink transition-colors group-hover:text-accent min-[400px]:text-[0.95rem] sm:break-words sm:[overflow-wrap:anywhere] 2xl:text-[1.05rem]">
                      {EMAIL}
                    </span>
                  </span>
                </a>

                {/* copy button stays at least 44px so it is easy to tap */}
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="flex h-[max(2.5rem,44px)] w-[max(2.5rem,44px)] shrink-0 items-center justify-center rounded-full border border-white/10 text-ink-soft transition-all duration-300 hover:border-accent hover:text-accent"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="check"
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0 }}
                        className="text-accent"
                      >
                        <Check className="size-[1.0625rem]" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                      >
                        <Copy className="size-[1.0625rem]" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </Reveal>

            {/* social links */}
            <Reveal
              delay={0.35}
              className="mt-5 grid max-w-[30rem] grid-cols-2 gap-2.5 min-[480px]:flex min-[480px]:max-w-none min-[480px]:flex-wrap sm:mt-6 sm:gap-3"
            >
              <a
                href="https://github.com/aaaedill"
                target="_blank"
                rel="noopener noreferrer"
                className={socialClass}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="size-[1.1875rem]"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.26 3.17 1.72.1-.72.39-1.2.71-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.14-2.97-.11-.28-.5-1.4.11-2.92 0 0 .93-.3 3.05 1.13a10.6 10.6 0 0 1 5.55 0c2.12-1.43 3.05-1.13 3.05-1.13.61 1.52.22 2.64.11 2.92.71.77 1.14 1.76 1.14 2.97 0 4.27-2.61 5.21-5.09 5.49.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/adil-abdullah-5a7482386"
                target="_blank"
                rel="noopener noreferrer"
                className={socialClass}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="size-[1.1875rem]"
                >
                  <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.1 18.9H5.2V9.6h2.9ZM6.65 8.33a1.68 1.68 0 1 1 .02-3.36 1.68 1.68 0 0 1-.02 3.36ZM18.9 18.9H16v-4.52c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.6h-2.9V9.6h2.78v1.27h.04a3.05 3.05 0 0 1 2.74-1.5c2.93 0 3.47 1.93 3.47 4.44Z" />
                </svg>
                LinkedIn
              </a>
            </Reveal>
          </div>

          {/* =========================================
              FORM (fields rise in one after another)
          ========================================= */}

          <motion.form
            onSubmit={handleContactSubmit}
            variants={formContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="glass border-gradient relative w-full min-w-0 rounded-3xl p-5 min-[480px]:p-6 sm:p-8 lg:p-8 xl:p-10 2xl:p-12"
          >
            {/* name + email: side by side on tablets and wide desktops, stacked otherwise */}
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-1 lg:gap-0 xl:grid-cols-2 xl:gap-5">
              <motion.div variants={fieldRise} className="group mb-0 lg:mb-6 xl:mb-0">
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
              className="group mb-6 mt-5 sm:mb-7 lg:mt-6 xl:mt-6"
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
                className="input-premium min-h-[9.375rem] resize-y sm:min-h-[11rem] lg:min-h-[12rem] 2xl:min-h-[14rem]"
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
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#08090B]/30 border-t-[#08090B]" />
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