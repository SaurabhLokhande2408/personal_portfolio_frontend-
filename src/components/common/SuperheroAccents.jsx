import { useCallback, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { playClickPop } from '../../utils/sfx';

/**
 * Full-height right-side Spider-Man web scrollbar.
 * Click or drag anywhere along the web rail to jump/scrub through the page.
 */
export function SpiderManScroll() {
  const reduced = useReducedMotion();
  const railRef = useRef(null);
  const draggingRef = useRef(false);
  const [said, setSaid] = useState(false);

  const { scrollYProgress } = useScroll();
  const thumbTop = useTransform(scrollYProgress, [0, 1], ['4%', '94%']);
  const webFillHeight = useTransform(scrollYProgress, [0, 1], ['4%', '94%']);
  const swing = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    reduced ? [0, 0, 0, 0, 0] : [-5, 5, -5, 4, 0]
  );

  const scrollFromClientY = useCallback((clientY) => {
    const rail = railRef.current;
    if (!rail) return;
    const rect = rail.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * maxScroll, behavior: 'auto' });
  }, []);

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    scrollFromClientY(e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    scrollFromClientY(e.clientY);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleMaskClick = (e) => {
    e.stopPropagation();
    playClickPop();
    setSaid(true);
    window.setTimeout(() => setSaid(false), 2400);
  };

  return (
    <div
      ref={railRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="fixed top-0 bottom-0 right-1.5 sm:right-2.5 z-[75] hidden md:flex w-8 flex-col items-center cursor-pointer select-none"
      role="slider"
      aria-label="Spider-Man scroll bar"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {/* Subtle full-height web track */}
      <div className="absolute inset-y-4 w-[2px] rounded-full bg-ink/15" aria-hidden="true" />

      {/* Active spun web trailing from the top behind Spider-Man */}
      <motion.div
        className="absolute top-0 w-[2.5px] rounded-full bg-gradient-to-b from-terracotta via-ink/80 to-ink"
        style={{ height: webFillHeight }}
        aria-hidden="true"
      />

      {/* Sliding Spider-Man mask thumb riding top → bottom */}
      <motion.button
        type="button"
        onClick={handleMaskClick}
        style={{ top: thumbTop, rotate: swing }}
        className="absolute -translate-y-1/2 flex items-center justify-center focus:outline-none group"
        title="Drag the web to scroll · Click me!"
      >
        <svg
          viewBox="0 0 44 48"
          className="h-10 w-9 drop-shadow-[2px_3px_0_rgba(0,0,0,0.28)] transition-transform group-hover:scale-110"
        >
          <ellipse cx="22" cy="24" rx="15" ry="18" fill="#B83A32" stroke="#1A1815" strokeWidth="2.5" />
          <path
            d="M22 6 V42 M7 24 H37 M11 13 Q22 20 33 13 M11 35 Q22 28 33 35"
            stroke="#1A1815"
            strokeWidth="1.05"
            opacity="0.58"
            fill="none"
          />
          <path
            d="M11 28 C12 34 18 35 20 29 C18 27 14 26 11 28 Z"
            fill="#FFFDF9"
            stroke="#1A1815"
            strokeWidth="2"
          />
          <path
            d="M33 28 C32 34 26 35 24 29 C26 27 30 26 33 28 Z"
            fill="#FFFDF9"
            stroke="#1A1815"
            strokeWidth="2"
          />
        </svg>

        {said && (
          <span className="pointer-events-none absolute right-11 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl border-2 border-ink bg-paper px-3 py-1 font-hand text-lg text-ink shadow-ink-sm">
            great code, great responsibility!
          </span>
        )}
      </motion.button>
    </div>
  );
}

/**
 * Scroll-rotating Iron Man Arc Reactor emblem.
 */
export function ArcReactorScroll({ className = '' }) {
  const reduced = useReducedMotion();
  const [pulse, setPulse] = useState(false);
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 540]);

  const handleClick = () => {
    playClickPop();
    setPulse(true);
    window.setTimeout(() => setPulse(false), 2200);
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-[#12161A] shadow-ink-sm transition hover:scale-105"
        title="Arc Reactor — click me"
        aria-label="Iron Man Arc Reactor"
      >
        <motion.svg viewBox="0 0 64 64" className="h-12 w-12" style={{ rotate }}>
          <circle cx="32" cy="32" r="26" fill="none" stroke="#89C9E8" strokeWidth="2.4" strokeDasharray="7 5" />
          <circle cx="32" cy="32" r="19" fill="none" stroke="#E4BE68" strokeWidth="1.6" opacity="0.7" />
          <polygon points="32,14 48,43 16,43" fill="#BFE8FA" fillOpacity="0.22" stroke="#BFE8FA" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="32" cy="33" r="6" fill="#E8FAFF" />
        </motion.svg>
        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-45 blur-md"
          style={{ background: 'radial-gradient(circle, rgba(137,201,232,0.55), transparent 70%)' }}
          aria-hidden="true"
        />
      </button>
      {pulse && (
        <span className="rounded-xl border-2 border-ink bg-paper px-3 py-1 font-mono text-[11px] font-semibold text-ink shadow-ink-sm">
          JARVIS online · Proof Saurabh builds.
        </span>
      )}
    </div>
  );
}
