import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
} from "motion/react";

/* =========================================
   SCROLL PROGRESS BAR (top of screen)
========================================= */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}


/* =========================================
   GLOBAL BACKGROUND
   Stars and two soft corner glows that sit
   behind every section.
========================================= */

// Fixed positions, so the sky is the same on every render
const STARS = Array.from({ length: 90 }, (_, i) => ({
  left: `${(i * 61.803) % 100}%`,
  top: `${(i * 41.421 + (i % 7) * 3.7) % 100}%`,
  size: i % 11 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
  opacity: [0.2, 0.35, 0.6][i % 3],
  twinkle: i % 9 === 0,
}));

const glow = (color) => `radial-gradient(circle, ${color}, transparent 68%)`;

export function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {STARS.map((star, i) => (
        <span
          key={i}
          className={`absolute rounded-full bg-ink ${star.twinkle ? "animate-pulse" : ""}`}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
          }}
        />
      ))}

      <div
        className="animate-aurora absolute -top-[25%] -right-[15%] size-[min(48rem,110vw)]"
        style={{ background: glow("rgba(139, 77, 255, 0.3)") }}
      />
      <div
        className="animate-aurora absolute -bottom-[25%] -left-[15%] size-[min(44rem,100vw)]"
        style={{ background: glow("rgba(255, 122, 89, 0.18)") }}
      />
    </div>
  );
}


/* =========================================
   CUSTOM CURSOR (desktop / mouse only)
   Already skipped on touch devices, no change needed.
========================================= */

export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const ringX = useSpring(x, { stiffness: 450, damping: 38, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 450, damping: 38, mass: 0.5 });

  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const isMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isMouse) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor");

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const over = (e) => {
      setHovering(
        !!e.target.closest?.("a, button, input, textarea, select, [data-cursor]")
      );
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.body.classList.remove("custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className={`cursor-ring ${hovering ? "is-hover" : ""}`}
        style={{ x: ringX, y: ringY }}
      />
      <motion.div className="cursor-dot" style={{ x, y }} />
    </>
  );
}


/* =========================================
   PRELOADER (intro counter)
========================================= */

export function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  // Lock scroll while the loader is on screen, unlock the moment it leaves.
  // <html> is locked as well as <body> because iOS Safari ignores
  // overflow:hidden on body alone and lets the page scroll behind the loader.
  useEffect(() => {
    if (!visible) return;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [visible]);

  // Counter
  useEffect(() => {
    const timer = setInterval(() => {
      setCount((c) => {
        if (c >= 100) {
          clearInterval(timer);
          return 100;
        }
        return c + 1;
      });
    }, 16);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (count === 100) {
      const t = setTimeout(() => setVisible(false), 350);
      return () => clearTimeout(t);
    }
  }, [count]);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden bg-bg"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* The eclipse: the moon slides over the sun as the count climbs.
              It swells on the way out */}
          <motion.div
            className="relative size-[min(17rem,68vw)]"
            exit={{ scale: 1.8 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "#FF9D75",
                boxShadow: "0 0 50px #FF7A59, 0 0 130px #8B4DFF",
              }}
            />
            <div
              className="absolute inset-0 rounded-full bg-bg"
              style={{
                transform: `translate(${(100 - count) * 0.32 + 8}%, -2%) scale(0.985)`,
              }}
            />

            <div
              className="absolute inset-0 flex items-center justify-center font-heading text-[clamp(3rem,12vw,4rem)] font-semibold leading-none tracking-tighter text-ink"
              style={{ textShadow: "0 0 18px rgba(13, 8, 20, 0.9)" }}
            >
              {String(count).padStart(2, "0")}
              <span className="ml-1 text-[0.5em] text-signal">%</span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative mt-16 font-mono text-xs uppercase tracking-[0.4em] text-accent"
          >
            Adil Abdullah
          </motion.p>

          <div className="relative mt-5 h-[2px] w-56 overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full origin-left"
              style={{
                background: "var(--accent-gradient)",
                transform: `scaleX(${count / 100})`,
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}