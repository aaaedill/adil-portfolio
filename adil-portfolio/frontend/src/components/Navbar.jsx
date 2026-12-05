import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Education", id: "education" },
  { name: "Contact", id: "contact" },
];

const EASE = [0.22, 1, 0.36, 1];

function Navbar({ ready = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  // Tile that was just tapped: it turns green straight away, even before the scroll starts
  const [clickedId, setClickedId] = useState(null);

  const shellRef = useRef(null);

  const reduce = useReducedMotion();

  const closeMenu = () => setMenuOpen(false);

  const toggleMenu = () => {
    if (!menuOpen) setClickedId(null);
    setMenuOpen((p) => !p);
  };

  // =========================================
  // SMOOTH SECTION SCROLLING (all #links)
  // =========================================

  useEffect(() => {
    const handleAnchorNavigation = (event) => {
      const el =
        event.target instanceof Element
          ? event.target
          : event.target?.parentElement;
      if (!el) return;

      const anchor = el.closest("a[href^='#']");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      let targetId;
      try {
        targetId = decodeURIComponent(href.substring(1));
      } catch {
        return;
      }

      const target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();
      closeMenu();

      const top = window.scrollY + target.getBoundingClientRect().top;

      if (window.location.hash !== `#${targetId}`) {
        window.history.pushState(null, "", `#${targetId}`);
      }

      window.scrollTo({
        top: Math.max(0, top),
        left: 0,
        behavior: reduce ? "auto" : "smooth",
      });
    };

    document.addEventListener("click", handleAnchorNavigation);
    return () => document.removeEventListener("click", handleAnchorNavigation);
  }, [reduce]);

  // =========================================
  // ACTIVE SECTION + SCROLLED STATE
  // =========================================

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      let current = "home";

      navItems.forEach((item) => {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= 160) {
          current = item.id;
        }
      });

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

      if (atBottom) current = "contact";

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // =========================================
  // CLOSE THE MENU: Escape key, or a tap/click outside the navbar
  // =========================================

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeMenu();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onPointerDown = (event) => {
      if (shellRef.current && !shellRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [menuOpen]);

  // Close the menu if the screen grows into desktop size (e.g. rotating a tablet)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setMenuOpen(false);

    if (mq.matches) setMenuOpen(false);

    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="pn-root">
      <style>{`
        .pn-root {
          /* responsive scale (overridden per breakpoint below) */
          --pn-px: 1rem;               /* page edge padding */
          --pn-pt: 0.75rem;            /* gap from top of screen */
          --pn-max: 68.75rem;          /* pill width at top of page */
          --pn-max-s: 55rem;           /* pill width once scrolled */
          --pn-pill-px: 0.625rem;
          --pn-pill-py: 0.5rem;
          --pn-pill-pl: 0.875rem;
          --pn-logo: 2.25rem;
          --pn-burger: 2.75rem;
          --pn-gap: 0.5rem;
          --pn-link-px: 0.65rem;
          --pn-link-py: 0.45rem;
          --pn-link-fs: 0.8rem;
          --pn-link-gap: 0.125rem;
          --pn-cta-px: 1rem;
          --pn-cta-py: 0.6rem;
          --pn-cta-fs: 0.8rem;

          /* dropdown menu (tile grid) */
          --pn-panel-p: 0.75rem;
          --pn-panel-gap: 0.5rem;
          --pn-panel-r: 1.25rem;
          --pn-tile-cols: 2;
          --pn-tile-fs: 0.92rem;
          --pn-tile-min: 2.9rem;
          --pn-tile-r: 0.85rem;

          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          display: flex;
          justify-content: center;
          pointer-events: none;
          padding-top: max(var(--pn-pt), env(safe-area-inset-top));
          padding-left: max(var(--pn-px), env(safe-area-inset-left));
          padding-right: max(var(--pn-px), env(safe-area-inset-right));
        }

        /* ── Shell: holds the pill AND the dropdown, so both share one width ── */
        .pn-shell {
          pointer-events: auto;
          position: relative;
          width: 100%;
          max-width: var(--pn-max);
          transition: max-width 0.5s ease;
        }

        .pn-shell--scrolled { max-width: var(--pn-max-s); }

        /* ── Floating glass pill ── */
        .pn-pill {
          position: relative;
          z-index: 110;
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          align-items: center;
          width: 100%;
          padding:
            var(--pn-pill-py)
            var(--pn-pill-px)
            var(--pn-pill-py)
            var(--pn-pill-pl);
          border-radius: 9999px;
        }

        /* ── Logo ── */
        .pn-logo {
          display: flex;
          align-items: center;
          justify-self: start;
          min-width: 0;
          flex-shrink: 0;
        }

        .pn-logo img {
          display: block;
          width: var(--pn-logo);
          height: var(--pn-logo);
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .pn-logo:hover img { transform: scale(1.1); }

        /* ── Desktop links ── */
        .pn-nav {
          display: none;
          align-items: center;
          justify-self: center;
          min-width: 0;
          gap: var(--pn-link-gap);
        }

        .pn-link {
          position: relative;
          white-space: nowrap;
          border-radius: 9999px;
          padding: var(--pn-link-py) var(--pn-link-px);
          font-size: var(--pn-link-fs);
          transition: color 0.3s ease;
        }

        /* ── Right side ── */
        .pn-right {
          display: flex;
          align-items: center;
          justify-self: end;
          flex-shrink: 0;
          gap: var(--pn-gap);
        }

        .pn-root .pn-cta {
          display: none;
          white-space: nowrap;
          padding: var(--pn-cta-py) var(--pn-cta-px);
          font-size: var(--pn-cta-fs);
        }

        /* Touch target never drops below 44px */
        .pn-burger {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: var(--pn-burger);
          height: var(--pn-burger);
          min-width: 44px;
          min-height: 44px;
          border-radius: 9999px;
          cursor: pointer;
          transition: color 0.3s ease, border-color 0.3s ease, transform 0.2s ease;
        }

        .pn-burger:active { transform: scale(0.95); }

        /* ── Dropdown panel (links as tiles, side by side) ── */
        .pn-panel {
          position: absolute;
          top: calc(100% + 0.5rem);
          left: 0;
          right: 0;
          z-index: 105;
          max-height: calc(100vh - 6rem);
          max-height: calc(100dvh - 6rem);
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: var(--pn-panel-p);
          border-radius: var(--pn-panel-r);
          background: linear-gradient(180deg, rgba(22, 22, 22, 0.94), rgba(8, 9, 11, 0.97));
          border: 1px solid rgba(255, 255, 255, 0.1);
          -webkit-backdrop-filter: blur(24px) saturate(160%);
          backdrop-filter: blur(24px) saturate(160%);
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.08) inset,
            0 28px 48px -14px rgba(0, 0, 0, 0.85);
          transform-origin: top center;
        }

        .pn-tiles {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(var(--pn-tile-cols), minmax(0, 1fr));
          gap: var(--pn-panel-gap);
        }

        .pn-tile {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: var(--pn-tile-min);
          padding: 0.5rem 0.75rem;
          border-radius: var(--pn-tile-r);
          font-size: var(--pn-tile-fs);
          font-weight: 600;
          text-align: center;
          transition: color 0.3s ease, background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }


        /* "Let's Talk" tile: full width, phones only (the pill shows the button from 640px) */
        .pn-root .pn-mcta {
          display: flex;
          align-items: center;
          justify-content: center;
          grid-column: 1 / -1;
          width: 100%;
          min-height: var(--pn-tile-min);
          margin-top: 0.25rem;
          border-radius: var(--pn-tile-r);
        }

        /* ══════════ Responsive scale ══════════ */

        /* ≥ 400px: large phones */
        @media (min-width: 400px) {
          .pn-root {
            --pn-pill-pl: 1rem;
            --pn-logo: 2.4rem;
            --pn-panel-p: 0.875rem;
            --pn-tile-fs: 0.95rem;
          }
        }

        /* ≥ 480px */
        @media (min-width: 480px) {
          .pn-root {
            --pn-pt: 0.875rem;
            --pn-panel-gap: 0.6rem;
            --pn-tile-min: 3.1rem;
          }
        }

        /* ≥ 520px: tiles go 3 across (6 links = 2 even rows) */
        @media (min-width: 520px) {
          .pn-root { --pn-tile-cols: 3; }
        }

        /* ≥ 640px: tablets. "Let's Talk" appears in the pill, so the tile is hidden */
        @media (min-width: 640px) {
          .pn-root {
            --pn-px: 1.25rem;
            --pn-pt: 1rem;
            --pn-pill-px: 0.75rem;
            --pn-pill-pl: 1.25rem;
            --pn-logo: 2.5rem;
            --pn-panel-p: 1rem;
            --pn-panel-gap: 0.75rem;
            --pn-panel-r: 1.5rem;
            --pn-tile-fs: 1rem;
            --pn-tile-min: 3.5rem;
          }

          .pn-root .pn-cta {
            display: inline-flex;
            align-items: center;
          }

          .pn-root .pn-mcta,
          .pn-root .pn-mcta-wrap { display: none; }
        }

        /* ≥ 768px */
        @media (min-width: 768px) {
          .pn-root {
            --pn-pt: 1.125rem;
            --pn-cta-px: 1.1rem;
            --pn-panel-p: 1.25rem;
            --pn-tile-fs: 1.05rem;
            --pn-tile-min: 3.75rem;
          }
        }

        /* ≥ 1024px: laptops. Desktop links appear, burger + dropdown go away */
        @media (min-width: 1024px) {
          .pn-root {
            --pn-px: 2rem;
            --pn-pt: 1.25rem;
            --pn-pill-pl: 0.75rem;
            --pn-link-px: 0.8rem;
            --pn-link-fs: 0.8rem;
            --pn-cta-fs: 0.8rem;
          }

          .pn-nav { display: flex; }
          .pn-burger { display: none; }
          .pn-panel { display: none; }
        }

        /* ≥ 1280px: desktops */
        @media (min-width: 1280px) {
          .pn-root {
            --pn-link-px: 1rem;
            --pn-link-fs: 0.85rem;
            --pn-link-gap: 0.25rem;
            --pn-cta-px: 1.25rem;
            --pn-cta-fs: 0.85rem;
          }
        }

        /* ≥ 1536px: large monitors */
        @media (min-width: 1536px) {
          .pn-root {
            --pn-px: 2.5rem;
            --pn-pt: 1.5rem;
            --pn-max: 78rem;
            --pn-max-s: 62rem;
            --pn-logo: 2.75rem;
            --pn-link-px: 1.1rem;
            --pn-link-fs: 0.92rem;
            --pn-cta-fs: 0.92rem;
          }
        }

        /* ≥ 1920px: ultra-wide */
        @media (min-width: 1920px) {
          .pn-root {
            --pn-max: 84rem;
            --pn-max-s: 66rem;
            --pn-link-fs: 1rem;
            --pn-cta-fs: 1rem;
          }
        }

        /* ── Very narrow phones ── */
        @media (max-width: 359px) {
          .pn-root {
            --pn-px: 0.75rem;
            --pn-pill-pl: 0.75rem;
            --pn-logo: 2rem;
            --pn-panel-p: 0.625rem;
            --pn-panel-gap: 0.4rem;
            --pn-tile-fs: 0.85rem;
            --pn-tile-min: 2.75rem;
          }
        }

        /* ── Short landscape phones: keep the dropdown on one screen ── */
        @media (max-height: 500px) and (orientation: landscape) {
          .pn-root { --pn-tile-cols: 3; --pn-tile-min: 2.5rem; }
          .pn-panel {
            max-height: calc(100dvh - 5rem);
            padding: 0.6rem;
          }
        }

        /* ── Reduced motion ── */
        @media (prefers-reduced-motion: reduce) {
          .pn-shell,
          .pn-logo img,
          .pn-link,
          .pn-burger,
          .pn-tile {
            transition: none !important;
          }
        }
      `}</style>

      <div
        ref={shellRef}
        className={`pn-shell ${scrolled ? "pn-shell--scrolled" : ""}`}
      >
        {/* =========================================
            FLOATING GLASS PILL
        ========================================= */}

        <motion.div
          initial={reduce ? { opacity: 0 } : { y: -120, opacity: 0 }}
          animate={
            ready
              ? reduce
                ? { opacity: 1 }
                : { y: 0, opacity: 1 }
              : reduce
                ? { opacity: 0 }
                : { y: -120, opacity: 0 }
          }
          transition={reduce ? { duration: 0.01 } : { duration: 0.9, ease: EASE }}
          className={`pn-pill transition-all duration-500 ${
            scrolled || menuOpen
              ? "glass-nav"
              : "border border-transparent bg-transparent"
          }`}
        >
          {/* LOGO */}
          <a
            href="#home"
            onClick={closeMenu}
            aria-label="AD - Home"
            className="pn-logo"
          >
            <img src="/ad-logo.png" alt="AD Logo" />
          </a>

          {/* DESKTOP LINKS */}
          <nav aria-label="Main navigation" className="pn-nav">
            {navItems.map((item) => {
              const active = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={`pn-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 ${
                    active ? "text-[#08090B]" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={
                        reduce
                          ? { duration: 0.01 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  <span className="relative z-10 font-medium">{item.name}</span>
                </a>
              );
            })}
          </nav>

          {/* RIGHT SIDE */}
          <div className="pn-right">
            <a
              href="#contact"
              onClick={closeMenu}
              className="btn btn-ghost pn-cta"
            >
              Let&apos;s Talk
              {/* className sizes scale with the root font size; numeric `size` would not */}
              <ArrowUpRight className="size-4" />
            </a>

            <button
              type="button"
              onClick={toggleMenu}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="pn-burger border border-white/10 bg-white/5 text-ink hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
            >
              {menuOpen ? (
                <X className="size-[1.375rem]" />
              ) : (
                <Menu className="size-[1.375rem]" />
              )}
            </button>
          </div>
        </motion.div>

        {/* =========================================
            DROPDOWN MENU (links stacked in tiles, side by side)
        ========================================= */}

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={
                reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }
              }
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={
                reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }
              }
              transition={
                reduce ? { duration: 0.01 } : { duration: 0.35, ease: EASE }
              }
              className="pn-panel"
            >
              <ul className="pn-tiles">
                {navItems.map((item, i) => {
                  const active = activeSection === item.id;
                  const green = active || clickedId === item.id;

                  return (
                    <motion.li
                      key={item.id}
                      initial={
                        reduce ? { opacity: 0 } : { opacity: 0, y: 12 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: reduce ? 0 : 0.08 + i * 0.04,
                        duration: reduce ? 0.01 : 0.45,
                        ease: EASE,
                      }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={() => {
                          setClickedId(item.id);
                          closeMenu();
                        }}
                        aria-current={active ? "location" : undefined}
                        className={`pn-tile border focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 active:border-transparent active:bg-accent active:text-[#08090B] ${
                          green
                            ? "border-transparent bg-accent text-[#08090B]"
                            : "border-white/[0.07] bg-white/[0.04] text-ink-soft hover:border-accent hover:bg-accent/10 hover:text-ink"
                        }`}
                      >
                        {item.name}
                      </a>
                    </motion.li>
                  );
                })}

                {/* Phones only: full-width Let's Talk tile */}
                <motion.li
                  className="pn-mcta-wrap"
                  style={{ gridColumn: "1 / -1" }}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.08 + navItems.length * 0.04,
                    duration: reduce ? 0.01 : 0.45,
                    ease: EASE,
                  }}
                >
                  <a
                    href="#contact"
                    onClick={closeMenu}
                    className="btn btn-primary pn-mcta relative"
                  >
                    Let&apos;s Talk
                    <ArrowUpRight className="size-[1.125rem]" />
                  </a>
                </motion.li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default Navbar;