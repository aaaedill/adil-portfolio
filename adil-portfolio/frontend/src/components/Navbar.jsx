import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Education", id: "education" },
  { name: "Contact", id: "contact" },
];

const EASE = [0.16, 1, 0.3, 1];

function Navbar({ ready = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  // Desktop: link currently under the cursor (drives the sliding hover pill)
  const [hoveredId, setHoveredId] = useState(null);
  // Tile that was just tapped: it highlights straight away, even before the scroll starts
  const [clickedId, setClickedId] = useState(null);

  const shellRef = useRef(null);

  const reduce = useReducedMotion();

  // Reading-progress hairline along the bottom of the pill
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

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

  const elevated = scrolled || menuOpen;

  return (
    <header className="pn-root">
      <style>{`
        .pn-root {
          /* responsive scale (overridden per breakpoint below) */
          --pn-px: 1rem;               /* page edge padding */
          --pn-pt: 0.75rem;            /* gap from top of screen */
          --pn-max: 72rem;             /* pill width at top of page */
          --pn-max-s: 56rem;           /* pill width once scrolled */
          --pn-pill-px: 0.5rem;
          --pn-pill-py: 0.5rem;
          --pn-pill-pl: 0.875rem;
          --pn-logo: 2.125rem;
          --pn-burger: 2.75rem;
          --pn-gap: 0.5rem;
          --pn-link-px: 0.75rem;
          --pn-link-py: 0.5rem;
          --pn-link-fs: 0.8125rem;
          --pn-link-gap: 0.125rem;
          --pn-cta-px: 1rem;
          --pn-cta-py: 0.55rem;
          --pn-cta-fs: 0.8125rem;

          /* dropdown menu (tile grid) */
          --pn-panel-p: 0.75rem;
          --pn-panel-gap: 0.5rem;
          --pn-panel-r: 1.875rem;
          --pn-tile-cols: 2;
          --pn-tile-fs: 0.95rem;
          --pn-tile-min: 3.25rem;
          --pn-tile-r: 1.25rem;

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
          transition: max-width 0.7s var(--ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1));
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
          transition:
            background 0.5s ease,
            border-color 0.5s ease,
            box-shadow 0.5s ease,
            backdrop-filter 0.5s ease;
        }

        .pn-pill.pn-pill--elevated {
          background: rgba(19, 13, 29, 0.85);
          box-shadow: var(--inner-highlight), 0 18px 44px -18px rgba(0, 0, 0, 0.8);
        }

        /* Reading progress hairline */
        .pn-progress {
          position: absolute;
          left: 1.5rem;
          right: 1.5rem;
          bottom: -1px;
          height: 2px;
          transform-origin: 0% 50%;
          background: linear-gradient(90deg, transparent, #FF8A65 20%, #B07CFF 80%, transparent);
          pointer-events: none;
          transition: opacity 0.4s ease;
        }

        /* ── Logo ── */
        .pn-logo {
          display: flex;
          align-items: center;
          gap: 0.625rem;
          justify-self: start;
          min-width: 0;
          flex-shrink: 0;
          border-radius: 9999px;
        }

        .pn-logo {
          justify-content: center;
          width: calc(var(--pn-logo) + 0.375rem);
          height: calc(var(--pn-logo) + 0.375rem);
          background: var(--bg-primary);
          box-shadow: -2px -2px 9px rgba(255, 122, 89, 0.9), -4px -2px 16px rgba(139, 77, 255, 0.85);
          transition: box-shadow 0.6s var(--ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1));
        }

        .pn-logo img {
          display: block;
          width: calc(var(--pn-logo) * 0.72);
          height: calc(var(--pn-logo) * 0.72);
          object-fit: contain;
          transition: transform 0.6s var(--ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1));
        }

        /* the light swings round the ring on hover / tap */
        @media (hover: hover) and (pointer: fine) {
          .pn-logo:hover { box-shadow: 3px 2px 10px rgba(255, 122, 89, 0.9), 5px 3px 18px rgba(139, 77, 255, 0.85); }
          .pn-logo:hover img { transform: scale(1.08); }
        }

        .pn-logo:active img { transform: scale(0.94); }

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
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          border-radius: 9999px;
          padding: var(--pn-link-py) var(--pn-link-px);
          font-size: var(--pn-link-fs);
          font-weight: 450;
          letter-spacing: -0.005em;
          color: var(--text-secondary);
          transition: color 0.35s ease;
        }

        .pn-link:hover,
        .pn-link[aria-current="location"] {
          color: var(--text-primary);
        }

        .pn-link-hover {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          background: rgba(246, 239, 250, 0.07);
        }

        .pn-link-halo {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          background: rgba(176, 124, 255, 0.12);
          box-shadow:
            0 0 0 1px rgba(176, 124, 255, 0.4),
            0 0 22px rgba(139, 77, 255, 0.45);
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
          min-height: 2.5rem;
          white-space: nowrap;
          padding: var(--pn-cta-py) var(--pn-cta-px);
          font-size: var(--pn-cta-fs);
        }

        .pn-root .pn-cta svg {
          transition: transform 0.5s var(--ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1));
        }

        @media (hover: hover) and (pointer: fine) {
          .pn-root .pn-cta:hover svg { transform: rotate(45deg); }
        }

        .pn-root .pn-cta:active svg { transform: rotate(45deg); }

        /* ── Burger (two lines that morph into an X). Touch target never drops below 44px ── */
        .pn-burger {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.3125rem;
          flex-shrink: 0;
          width: var(--pn-burger);
          height: var(--pn-burger);
          min-width: 44px;
          min-height: 44px;
          border-radius: 9999px;
          color: var(--text-primary);
          background: rgba(246, 239, 250, 0.05);
          border: 1px solid var(--border-strong);
          cursor: pointer;
          transition:
            color 0.3s ease,
            background 0.3s ease,
            border-color 0.3s ease,
            transform 0.3s var(--ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1));
        }

        .pn-burger-line {
          display: block;
          width: 1.125rem;
          height: 1.5px;
          border-radius: 9999px;
          background: currentColor;
        }

        @media (hover: hover) and (pointer: fine) {
          .pn-burger:hover {
            color: var(--accent);
            border-color: var(--border-hover);
            background: var(--accent-muted);
          }
        }

        .pn-burger:active {
          transform: scale(0.92);
          color: var(--accent);
          border-color: var(--border-hover);
          background: var(--accent-muted);
        }

        .pn-burger[aria-expanded="true"] {
          color: var(--accent);
          border-color: var(--border-hover);
          background: var(--accent-muted);
        }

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
          background: rgba(25, 17, 37, 0.95);
          border: 1px solid var(--glass-border);
          -webkit-backdrop-filter: blur(24px) saturate(160%);
          backdrop-filter: blur(24px) saturate(160%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.06),
            0 32px 64px -20px rgba(0, 0, 0, 0.85),
            0 20px 60px -24px rgba(139, 77, 255, 0.55);
          transform-origin: top right;
        }

        .pn-panel-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.25rem 0.375rem 0.75rem;
        }

        .pn-panel-meta {
          font-family: var(--font-mono);
          font-size: max(0.7rem, 11px);
          letter-spacing: 0.08em;
          color: var(--text-muted);
          text-transform: uppercase;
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
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          width: 100%;
          min-height: var(--pn-tile-min);
          padding: 0.75rem 0.9rem 0.75rem 1rem;
          border-radius: var(--pn-tile-r);
          font-size: var(--pn-tile-fs);
          font-weight: 500;
          letter-spacing: -0.01em;
          color: var(--text-secondary);
          background: rgba(246, 239, 250, 0.03);
          border: 1px solid var(--border);
          overflow: hidden;
          transition:
            color 0.35s ease,
            background 0.35s ease,
            border-color 0.35s ease,
            transform 0.4s var(--ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1));
        }

        .pn-tile-label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          min-width: 0;
        }

        .pn-tile-dot {
          width: 0.3125rem;
          height: 0.3125rem;
          flex-shrink: 0;
          border-radius: 9999px;
          background: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-muted);
          transform: scale(0);
          transition: transform 0.4s var(--ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1));
        }

        .pn-tile-arrow {
          flex-shrink: 0;
          color: var(--accent);
          opacity: 0.55;
          transform: translate(-0.2rem, 0.2rem);
          transition:
            opacity 0.35s ease,
            transform 0.45s var(--ease-out-expo, cubic-bezier(0.16, 1, 0.3, 1)),
            color 0.35s ease;
        }

        /* Highlighted (active section or just tapped) */
        .pn-tile.is-current {
          color: var(--text-primary);
          background: linear-gradient(120deg, rgba(255, 138, 101, 0.14), rgba(139, 77, 255, 0.22));
          border-color: var(--border-hover);
        }

        .pn-tile.is-current .pn-tile-dot { transform: scale(1); }

        .pn-tile.is-current .pn-tile-arrow {
          opacity: 1;
          color: var(--accent);
          transform: translate(0, 0);
        }

        /* Hover (desktop pointer) + press (touch) share the same feel */
        @media (hover: hover) and (pointer: fine) {
          .pn-tile:hover {
            color: var(--text-primary);
            border-color: var(--border-hover);
            background: var(--accent-muted);
          }

          .pn-tile:hover .pn-tile-arrow {
            opacity: 1;
            color: var(--accent);
            transform: translate(0, 0);
          }
        }

        .pn-tile:active {
          transform: scale(0.97);
          color: var(--text-primary);
          border-color: var(--border-hover);
          background: var(--accent-muted);
        }

        .pn-tile:active .pn-tile-arrow {
          opacity: 1;
          color: var(--accent);
          transform: translate(0, 0);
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
          border-radius: 9999px;
          font-size: var(--pn-tile-fs);
        }

        /* ══════════ Responsive scale ══════════ */

        /* ≥ 400px: large phones */
        @media (min-width: 400px) {
          .pn-root {
            --pn-pill-pl: 1rem;
            --pn-logo: 2.25rem;
            --pn-panel-p: 0.875rem;
            --pn-tile-fs: 0.975rem;
          }
        }

        /* ≥ 480px */
        @media (min-width: 480px) {
          .pn-root {
            --pn-pt: 0.875rem;
            --pn-panel-gap: 0.6rem;
            --pn-tile-min: 3.4rem;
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
            --pn-pill-px: 0.5rem;
            --pn-pill-pl: 1.125rem;
            --pn-logo: 2.375rem;
            --pn-panel-p: 1rem;
            --pn-panel-gap: 0.75rem;
            --pn-panel-r: 2rem;
            --pn-tile-fs: 1rem;
            --pn-tile-min: 3.75rem;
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
            --pn-cta-px: 1.15rem;
            --pn-panel-p: 1.25rem;
            --pn-tile-fs: 1.05rem;
            --pn-tile-min: 4rem;
          }
        }

        /* ≥ 1024px: laptops. Desktop links appear, burger + dropdown go away */
        @media (min-width: 1024px) {
          .pn-root {
            --pn-px: 2rem;
            --pn-pt: 1.25rem;
            --pn-pill-pl: 0.875rem;
            --pn-link-px: 0.85rem;
            --pn-link-fs: 0.8125rem;
            --pn-cta-fs: 0.8125rem;
          }

          .pn-nav { display: flex; }
          .pn-burger { display: none; }
          .pn-panel { display: none; }
        }

        /* ≥ 1280px: desktops */
        @media (min-width: 1280px) {
          .pn-root {
            --pn-link-px: 1rem;
            --pn-link-fs: 0.875rem;
            --pn-link-gap: 0.25rem;
            --pn-cta-px: 1.25rem;
            --pn-cta-fs: 0.875rem;
          }
        }

        /* ≥ 1536px: large monitors */
        @media (min-width: 1536px) {
          .pn-root {
            --pn-px: 2.5rem;
            --pn-pt: 1.5rem;
            --pn-max: 80rem;
            --pn-max-s: 62rem;
            --pn-logo: 2.625rem;
            --pn-link-px: 1.1rem;
            --pn-link-fs: 0.925rem;
            --pn-cta-fs: 0.925rem;
          }
        }

        /* ≥ 1920px: ultra-wide */
        @media (min-width: 1920px) {
          .pn-root {
            --pn-max: 86rem;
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
            --pn-logo: 1.9rem;
            --pn-panel-p: 0.625rem;
            --pn-panel-gap: 0.4rem;
            --pn-tile-fs: 0.875rem;
            --pn-tile-min: 2.9rem;
          }

          .pn-tile { padding: 0.6rem 0.7rem 0.6rem 0.8rem; }
        }

        /* ── Short landscape phones: keep the dropdown on one screen ── */
        @media (max-height: 500px) and (orientation: landscape) {
          .pn-root { --pn-tile-cols: 3; --pn-tile-min: 2.6rem; }
          .pn-panel {
            max-height: calc(100dvh - 5rem);
            padding: 0.6rem;
          }
          .pn-panel-head { display: none; }
        }

        /* ── Reduced motion ── */
        @media (prefers-reduced-motion: reduce) {
          .pn-shell,
          .pn-pill,
          .pn-logo img,
          .pn-link,
          .pn-burger,
          .pn-tile,
          .pn-tile-arrow,
          .pn-tile-dot {
            transition: none !important;
          }
        }
      `}</style>

      <div
        ref={shellRef}
        className={`pn-shell ${scrolled ? "pn-shell--scrolled" : ""}`}
      >
        {/* =========================================
            HALO PILL
        ========================================= */}

        <motion.div
          initial={
            reduce
              ? { opacity: 0 }
              : { y: -100, opacity: 0, filter: "blur(8px)" }
          }
          animate={
            ready
              ? reduce
                ? { opacity: 1 }
                : { y: 0, opacity: 1, filter: "blur(0px)" }
              : reduce
                ? { opacity: 0 }
                : { y: -100, opacity: 0, filter: "blur(8px)" }
          }
          transition={reduce ? { duration: 0.01 } : { duration: 1, ease: EASE }}
          className={`pn-pill glass-nav ${elevated ? "pn-pill--elevated" : ""}`}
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
          <nav
            aria-label="Main navigation"
            className="pn-nav"
            onMouseLeave={() => setHoveredId(null)}
          >
            {navItems.map((item) => {
              const active = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  className="pn-link"
                >
                  {hoveredId === item.id && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className="pn-link-hover"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={
                        reduce
                          ? { duration: 0.01 }
                          : { type: "spring", stiffness: 420, damping: 36 }
                      }
                    />
                  )}

                  {active && (
                    <motion.span
                      layoutId="nav-active-halo"
                      className="pn-link-halo"
                      transition={
                        reduce
                          ? { duration: 0.01 }
                          : { type: "spring", stiffness: 380, damping: 30 }
                      }
                    />
                  )}

                  <span className="relative z-10">{item.name}</span>
                </a>
              );
            })}
          </nav>

          {/* RIGHT SIDE */}
          <div className="pn-right">
            <a
              href="#contact"
              onClick={closeMenu}
              className="btn btn-primary pn-cta"
            >
              Let&apos;s Talk
              {/* className sizes scale with the root font size; numeric `size` would not */}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={toggleMenu}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="pn-burger"
            >
              <motion.span
                className="pn-burger-line"
                animate={
                  menuOpen ? { y: 3.4, rotate: 45 } : { y: 0, rotate: 0 }
                }
                transition={
                  reduce ? { duration: 0.01 } : { duration: 0.45, ease: EASE }
                }
              />
              <motion.span
                className="pn-burger-line"
                animate={
                  menuOpen
                    ? { y: -3.4, rotate: -45, width: "1.125rem" }
                    : { y: 0, rotate: 0, width: "0.75rem" }
                }
                style={{ alignSelf: "center" }}
                transition={
                  reduce ? { duration: 0.01 } : { duration: 0.45, ease: EASE }
                }
              />
            </button>
          </div>

          {/* Scroll progress hairline */}
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="pn-progress"
              style={{
                scaleX: progress,
                opacity: scrolled && !menuOpen ? 1 : 0,
              }}
            />
          )}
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
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, y: -10, scale: 0.96, filter: "blur(6px)" }
              }
              animate={
                reduce
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
              }
              exit={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.97, filter: "blur(4px)" }
              }
              transition={
                reduce ? { duration: 0.01 } : { duration: 0.45, ease: EASE }
              }
              className="pn-panel"
            >
              <motion.div
                className="pn-panel-head"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reduce ? 0 : 0.05,
                  duration: reduce ? 0.01 : 0.4,
                  ease: EASE,
                }}
              >
                <span className="section-label">Navigate</span>
                <span className="pn-panel-meta">
                  {navItems.find((n) => n.id === activeSection)?.name}
                </span>
              </motion.div>

              <ul className="pn-tiles">
                {navItems.map((item, i) => {
                  const active = activeSection === item.id;
                  const highlighted = active || clickedId === item.id;

                  return (
                    <motion.li
                      key={item.id}
                      initial={
                        reduce
                          ? { opacity: 0 }
                          : { opacity: 0, y: 14, filter: "blur(4px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        delay: reduce ? 0 : 0.08 + i * 0.045,
                        duration: reduce ? 0.01 : 0.5,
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
                        className={`pn-tile ${highlighted ? "is-current" : ""}`}
                      >
                        <span className="pn-tile-label">
                          <span className="pn-tile-dot" aria-hidden="true" />
                          {item.name}
                        </span>
                        <ArrowUpRight
                          className="pn-tile-arrow size-4"
                          aria-hidden="true"
                        />
                      </a>
                    </motion.li>
                  );
                })}

                {/* Phones only: full-width Let's Talk tile */}
                <motion.li
                  className="pn-mcta-wrap"
                  style={{ gridColumn: "1 / -1" }}
                  initial={
                    reduce
                      ? { opacity: 0 }
                      : { opacity: 0, y: 14, filter: "blur(4px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    delay: reduce ? 0 : 0.08 + navItems.length * 0.045,
                    duration: reduce ? 0.01 : 0.5,
                    ease: EASE,
                  }}
                >
                  <a
                    href="#contact"
                    onClick={closeMenu}
                    className="btn btn-primary pn-mcta"
                  >
                    Let&apos;s Talk
                    <ArrowUpRight
                      className="size-[1.125rem]"
                      aria-hidden="true"
                    />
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