
import React from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";

/* ==========================================
   EDIT THESE: your real links
========================================== */

const EMAIL = "adilabd1313@gmail.com";

const socials = [
  { name: "GitHub", href: "https://github.com/aaaedill" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/adil-abdullah-5a7482386" },
  { name: "Email", href: `mailto:${EMAIL}` },
];

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

/* shared look for the small uppercase column titles (grows a little on big screens) */
const columnTitle =
  "mb-3 font-mono text-[length:max(0.75rem,10.5px)] font-medium uppercase tracking-[0.16em] text-ink-mute sm:mb-4 lg:mb-5 2xl:text-[0.85rem]";

/* shared look for every link in the columns */
const linkText =
  "text-[length:max(0.92rem,13px)] xl:text-[0.98rem] 2xl:text-[1.08rem]";

/*
  Layout map
  < 640px    : brand on top, Navigate + Connect side by side, email below
  640-767px  : same grid with more breathing room
  768-1023px : brand as a wide row (text left, status right), then 3 equal columns
  1024px+    : four columns (brand | Navigate | Connect | email)
  1280px+    : wider gaps and slightly larger type
  1536px+    : roomiest spacing, larger logo, type and name
*/

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#08090B]/80 md:backdrop-blur-sm">
      {/* top glow */}
      <div className="spotlight pointer-events-none absolute inset-x-0 top-0 h-72" />

      <div className="container relative z-10 pt-12 sm:pt-16 lg:pt-20 2xl:pt-24">
        {/* =========================================
            LINK COLUMNS
        ========================================= */}

        <div className="grid grid-cols-2 gap-x-6 gap-y-9 pb-4 sm:gap-x-10 sm:gap-y-10 md:grid-cols-3 md:gap-x-8 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-12 xl:gap-16 2xl:gap-24">
          {/* brand: a row at tablet width, a column on phones and laptops */}
          <div className="col-span-2 min-w-0 md:col-span-3 md:grid md:grid-cols-[1fr_auto] md:items-end md:gap-8 lg:col-span-1 lg:block">
            <div className="min-w-0">

              {/* FOOTER LOGO */}

              <a
                href="#home"
                aria-label="AD - Back to home"
                className="
                  inline-flex
                  w-fit
                  items-center
                  justify-start
                  transition-transform
                  duration-300
                  hover:scale-105
                "
              >
                <img
                  src="/ad-logo.png"
                  alt="AD Logo"
                  className="
                    h-10
                    w-10
                    object-contain
                    sm:h-11 sm:w-11
                    xl:h-12 xl:w-12
                    2xl:h-14 2xl:w-14
                  "
                />
              </a>

              <p className="mt-4 max-w-xs text-[length:max(0.92rem,13px)] sm:mt-5 sm:max-w-sm md:max-w-md lg:max-w-xs xl:max-w-sm xl:text-[1rem] 2xl:max-w-md 2xl:text-[1.1rem]">
                Full-stack MERN developer crafting fast, polished and
                user-focused web experiences.
              </p>
            </div>

            <div className="mt-5 inline-flex max-w-full items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 sm:mt-6 md:mt-0 lg:mt-6 2xl:px-5 2xl:py-2.5">
              <span className="status-dot shrink-0" />
              <span className="font-mono text-[length:max(0.75rem,10.5px)] text-ink-soft 2xl:text-[0.85rem]">
                Available for opportunities
              </span>
            </div>
          </div>

          {/* navigation */}
          <div className="min-w-0">
            <h3 className={columnTitle}>Navigate</h3>

            {/* py-1.5 makes every link an easy tap target without changing the laptop spacing */}
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.href}
                    className={`group inline-flex items-center gap-2 py-1.5 text-ink-soft transition-colors hover:text-accent ${linkText}`}
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" />
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* socials */}
          <div className="min-w-0">
            <h3 className={columnTitle}>Connect</h3>

            <ul className="flex flex-col">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className={`group inline-flex items-center gap-1.5 py-1.5 text-ink-soft transition-colors hover:text-accent ${linkText}`}
                  >
                    {s.name}
                    <ArrowUpRight className="size-[0.9375rem] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* mail */}
          <div className="col-span-2 min-w-0 md:col-span-1">
            <h3 className={columnTitle}>Say hello</h3>

            <a
              href={`mailto:${EMAIL}`}
              className={`inline-flex items-center gap-2 break-all py-1.5 text-ink-soft transition-colors hover:text-accent sm:break-words sm:[overflow-wrap:anywhere] ${linkText}`}
            >
              <Mail className="size-4 shrink-0" />
              {EMAIL}
            </a>
          </div>
        </div>
      </div>

      {/* =========================================
          GIANT OUTLINED NAME
          Scales with the screen width, with a higher cap on big monitors.
      ========================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 mt-10 select-none overflow-hidden text-center sm:mt-12 md:mt-16 2xl:mt-20"
      >
        <p className="text-outline whitespace-nowrap font-heading text-[clamp(2rem,10.5vw,12rem)] font-bold uppercase leading-[0.85] tracking-[-0.05em] 2xl:text-[clamp(12rem,10.5vw,15rem)]">
          Adil Abdullah
        </p>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#08090B] to-transparent" />
      </div>

      {/* =========================================
          BOTTOM BAR
          Phones: copyright + back-to-top on one row, credit line below.
          768px and up: one row (copyright | credit | back to top).
      ========================================= */}

      <div className="container relative z-10 pb-[calc(env(safe-area-inset-bottom,0px)_+_2rem)] 2xl:pb-[calc(env(safe-area-inset-bottom,0px)_+_2.5rem)]">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-4 border-t border-white/[0.08] pt-5 md:flex-nowrap md:gap-x-6 md:pt-6 2xl:pt-8">
          <p className="order-1 min-w-0 text-[length:max(0.8rem,12px)] text-ink-mute 2xl:text-[0.92rem]">
            © {new Date().getFullYear()} Adil Abdullah. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="group order-2 inline-flex shrink-0 items-center gap-3 text-[0.85rem] text-ink-soft transition-colors hover:text-accent md:order-3 2xl:text-[0.95rem]"
          >
            <span className="hidden sm:inline">Back to top</span>
            {/* circle stays at least 44px so it is easy to tap */}
            <span className="flex h-[max(2.5rem,44px)] w-[max(2.5rem,44px)] items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent group-hover:bg-accent group-hover:text-[#08090B]">
              <ArrowUp className="size-4" />
            </span>
          </a>

          <span className="order-3 w-full font-mono text-[length:max(0.65rem,10px)] tracking-[0.12em] text-ink-mute md:order-2 md:w-auto md:text-center 2xl:text-[0.78rem]">
            DESIGNED &amp; BUILT WITH REACT + MOTION
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;