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

/* ==========================================
   FOOTER — columns, then an eclipse rising
   behind the name
   Phones: brand, Navigate + Connect side by side, email.
   1024px and up: four columns.
========================================== */

function Footer() {
  return (
    <footer className="fo-root">
      <style>{`
        .fo-root {
          position: relative;
          overflow: hidden;
          text-align: left;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          background: #0d0814;
        }

        .fo-cols {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.75rem 1rem;
          padding-top: 2.5rem;
        }

        .fo-brand,
        .fo-mail { grid-column: span 2; min-width: 0; }

        .fo-logo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 3rem;
          height: 3rem;
          border: 2px solid #b07cff;
          border-radius: 9999px;
          box-shadow: 0 0 20px rgba(255, 138, 101, 0.45);
          transition: transform 0.3s ease;
        }

        .fo-logo:hover { transform: scale(1.07); }
        .fo-logo img { width: 70%; height: 70%; object-fit: contain; }

        .fo-tagline {
          max-width: 20rem;
          margin-top: 1rem;
          font-size: 0.85rem;
          line-height: 1.75;
        }

        .fo-status {
          display: inline-flex;
          align-items: center;
          gap: 0.7rem;
          max-width: 100%;
          margin-top: 1rem;
          padding: 0.5rem 0.9rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 9999px;
          font-family: "JetBrains Mono", monospace;
          font-size: 0.68rem;
          color: #afa3bd;
        }

        .fo-title {
          margin-bottom: 0.75rem;
          font-family: "JetBrains Mono", monospace;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #ff8a65;
        }

        .fo-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.375rem 0;
          font-size: 0.88rem;
          color: #afa3bd;
          transition: color 0.3s ease;
        }

        .fo-link:hover { color: #b07cff; }

        .fo-email { overflow-wrap: anywhere; color: #f6effa; }

        /* ── Eclipse horizon ── */
        .fo-horizon {
          position: relative;
          height: clamp(8rem, 18vw, 15rem);
          margin-top: 1rem;
          overflow: hidden;
          pointer-events: none;
          user-select: none;
          -webkit-mask-image: linear-gradient(to bottom, transparent, #000 30%);
          mask-image: linear-gradient(to bottom, transparent, #000 30%);
        }

        .fo-sun {
          position: absolute;
          top: 38%;
          left: 50%;
          width: clamp(30rem, 70vw, 75rem);
          aspect-ratio: 1;
          transform: translateX(-50%);
          border-radius: 50%;
          background: #0d0814;
          box-shadow: 0 -3px 0 #ff8a65,
                      0 -12px 40px 6px rgba(176, 124, 255, 0.5),
                      0 -24px 80px 22px rgba(255, 138, 101, 0.2);
        }

        .fo-name {
          position: absolute;
          right: 0;
          bottom: 0.75rem;
          left: 0;
          text-align: center;
          white-space: nowrap;
          font-family: Sora, sans-serif;
          font-size: clamp(2rem, 10vw, 11rem);
          font-weight: 600;
          line-height: 1;
          letter-spacing: -0.05em;
          text-transform: uppercase;
          color: rgba(176, 124, 255, 0.28);
        }

        /* ── Bottom bar ── */
        .fo-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem 1rem;
          padding-top: 1.25rem;
          padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 1.75rem);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .fo-copy { order: 1; min-width: 0; font-size: 0.75rem; color: #8a7f99; }

        .fo-top {
          order: 2;
          display: inline-flex;
          flex: none;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: #afa3bd;
        }

        .fo-top-text { display: none; }

        .fo-circle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.75rem;
          height: 2.75rem;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 9999px;
          transition: transform 0.3s ease, background-color 0.3s ease;
        }

        .fo-top:hover .fo-circle { transform: translateY(-4px); background: #b07cff; color: #160b1f; }

        .fo-credit {
          order: 3;
          width: 100%;
          font-family: "JetBrains Mono", monospace;
          font-size: 0.62rem;
          letter-spacing: 0.12em;
          color: #8a7f99;
        }

        @media (min-width: 640px) {
          .fo-cols { gap: 2.5rem 2rem; padding-top: 4rem; }
          .fo-tagline { font-size: 0.95rem; }
          .fo-link { font-size: 0.95rem; }
          .fo-top-text { display: inline; }
        }

        @media (min-width: 768px) {
          .fo-cols { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .fo-brand { grid-column: span 3; }
          .fo-mail { grid-column: auto; }
          .fo-credit { order: 2; width: auto; }
          .fo-top { order: 3; }
        }

        @media (min-width: 1024px) {
          .fo-cols { grid-template-columns: 1.6fr 1fr 1fr 1.3fr; gap: 3rem; }
          .fo-brand { grid-column: auto; }
        }
      `}</style>

      <div className="container">
        <div className="fo-cols">
          <div className="fo-brand">
            <a href="#home" aria-label="AD - Back to home" className="fo-logo">
              <img src="/ad-logo.png" alt="AD Logo" />
            </a>

            <p className="fo-tagline">
              Full-stack MERN developer crafting fast, polished and
              user-focused web experiences.
            </p>

            <div className="fo-status">
              <span className="status-dot shrink-0" />
              <span>Available for opportunities</span>
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="fo-title">Navigate</h3>

            <ul className="flex flex-col items-start">
              {links.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="fo-link">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <h3 className="fo-title">Connect</h3>

            <ul className="flex flex-col items-start">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="fo-link"
                  >
                    {s.name}
                    <ArrowUpRight className="size-[0.9375rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="fo-mail">
            <h3 className="fo-title">Say hello</h3>

            <a href={`mailto:${EMAIL}`} className="fo-link fo-email">
              <Mail className="size-4 shrink-0" />
              {EMAIL}
            </a>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="fo-horizon">
        <div className="fo-sun" />
        <p className="fo-name">Adil Abdullah</p>
      </div>

      <div className="container">
        <div className="fo-bar">
          <p className="fo-copy">
            © {new Date().getFullYear()} Adil Abdullah. All rights reserved.
          </p>

          <a href="#home" aria-label="Back to top" className="fo-top">
            <span className="fo-top-text">Back to top</span>
            <span className="fo-circle">
              <ArrowUp className="size-4" />
            </span>
          </a>

          <span className="fo-credit">
            DESIGNED &amp; BUILT WITH REACT + MOTION
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;