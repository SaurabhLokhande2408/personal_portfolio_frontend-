import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personal } from '../../data/personal';
import { playBootChime } from '../../utils/sfx';

/**
 * Editorial full-bleed loading screen:
 * Oversized serif counter (0 → 100), single ink hairline with a glowing tip,
 * and a clean upward cinema sheet wipe revealing the Hero underneath.
 * Always plays on page load/refresh (fast-completes for prefers-reduced-motion).
 */
export function LoadingScreen({ reducedMotion }) {
  const [phase, setPhase] = useState('running'); // 'running' | 'ready' | 'done'
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const pre = document.getElementById('pre-loader');
    if (pre) pre.remove();

    const prevOverflow = document.body.style.overflow;
    if (phase !== 'done') {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = prevOverflow || '';
    }
    return () => {
      document.body.style.overflow = prevOverflow || '';
    };
  }, [phase]);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      const t = window.setTimeout(() => setPhase('done'), 140);
      return () => window.clearTimeout(t);
    }

    const start = performance.now();
    const duration = 1350;
    let rafId;
    let doneTimer;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out-cubic feel
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.min(100, Math.round(eased * 100));
      setProgress(value);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setPhase('ready');
        playBootChime();
        doneTimer = window.setTimeout(() => setPhase('done'), 260);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (doneTimer) window.clearTimeout(doneTimer);
    };
  }, [reducedMotion]);

  const isDark =
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  const bg = isDark ? '#100F0D' : '#F8F5EF';
  const fg = isDark ? '#F6F2EA' : '#242321';
  const sub = isDark ? '#B2AA9E' : '#6E6860';
  const accent = isDark ? '#E08470' : '#A65E4F';
  const gold = isDark ? '#E4BE68' : '#D6B36A';
  const track = isDark ? 'rgba(246,242,234,0.14)' : 'rgba(36,35,33,0.12)';

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="editorial-loader"
          initial={{ y: '0%' }}
          exit={{ y: '-102%' }}
          transition={{ duration: reducedMotion ? 0.1 : 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col justify-between px-6 py-8 sm:px-12 sm:py-12 lg:px-16"
          style={{
            backgroundColor: bg,
            color: fg,
            backgroundImage: 'radial-gradient(var(--dot-color) 0.8px, transparent 0.8px)',
            backgroundSize: '24px 24px',
          }}
          aria-live="polite"
          aria-label="Loading Saurabh Lokhande portfolio"
        >
          {/* Top quiet header */}
          <div
            className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em]"
            style={{ color: sub }}
          >
            <span>{personal.fullName}</span>
            <span>{new Date().getFullYear()}</span>
          </div>

          {/* Center statement + giant minimalist progress line */}
          <div className="mx-auto w-full max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7"
            >
              <div
                className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl border-2"
                style={{
                  borderColor: fg,
                  boxShadow: `4px 4px 0 ${fg}, 0 0 24px -6px ${gold}`,
                }}
              >
                <img
                  src="/images/saurabh.dev.jpeg"
                  alt={personal.fullName}
                  fetchPriority="high"
                  decoding="sync"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <p className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] leading-none">
                {personal.fullName}
                <span style={{ color: accent }}>.</span>
              </p>
            </motion.div>

            {/* Full-width hairline progress track with glowing Arc tip */}
            <div className="relative mt-8 h-[2px] w-full" style={{ backgroundColor: track }}>
              <div
                className="relative h-full transition-[width] duration-75"
                style={{ width: `${progress}%`, backgroundColor: accent }}
              >
                <span
                  className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 translate-x-1/2 rounded-full"
                  style={{
                    backgroundColor: gold,
                    border: `2px solid ${fg}`,
                    boxShadow: `0 0 14px ${gold}`,
                  }}
                />
              </div>
            </div>

            <div
              className="mt-4 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em]"
              style={{ color: sub }}
            >
              <span>{phase === 'ready' ? 'Ready' : 'Loading portfolio'}</span>
              <span>Pune · India</span>
            </div>
          </div>

          {/* Bottom oversized editorial percentage */}
          <div className="flex items-end justify-between">
            <span className="font-hand text-2xl sm:text-3xl" style={{ color: accent }}>
              {phase === 'ready' ? 'welcome in →' : 'one moment…'}
            </span>
            <span className="font-serif text-6xl sm:text-8xl lg:text-[7rem] font-semibold tabular-nums leading-none tracking-[-0.04em]">
              {String(progress).padStart(2, '0')}
              <span className="text-3xl sm:text-5xl ml-1" style={{ color: accent }}>
                %
              </span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
