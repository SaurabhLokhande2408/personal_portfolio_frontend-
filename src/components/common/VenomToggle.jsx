import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Moon, Sun } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { playVenomMorph } from '../../utils/sfx';

/**
 * Silky 60fps Spider-Man Venom symbiote dark-mode transition.
 * Uses pure GPU-composited organic Bezier SVG shapes (no heavy per-frame
 * feTurbulence displacement filters), so it spreads slowly and smoothly
 * from the toggle button with zero glitching or stutter.
 */

// Pre-baked organic multi-tendril symbiote silhouette (centered at 500,500)
const SYMBIOTE_PATH =
  'M500,45 ' +
  'C555,52 580,152 638,166 ' +
  'C706,182 778,96 816,158 ' +
  'C850,214 786,296 822,350 ' +
  'C860,408 958,392 962,462 ' +
  'C966,534 868,548 846,608 ' +
  'C822,672 912,756 854,812 ' +
  'C798,866 716,788 656,824 ' +
  'C598,858 584,960 510,960 ' +
  'C434,960 422,866 364,832 ' +
  'C302,796 226,882 172,824 ' +
  'C118,766 196,684 166,618 ' +
  'C138,554 38,540 42,468 ' +
  'C46,396 144,404 178,346 ' +
  'C214,284 140,202 192,150 ' +
  'C244,98 322,188 380,160 ' +
  'C436,132 442,38 500,45 Z';

export function VenomToggle() {
  const reduced = useReducedMotion();
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('kaizen-theme') === 'dark';
  });
  const [wave, setWave] = useState(null); // { x, y, size, targetDark, exiting }

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      window.localStorage.setItem('kaizen-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent('themechange', { detail: { isDark } }));
  }, [isDark]);

  const handleToggle = (e) => {
    if (wave) return;
    const targetDark = !isDark;

    if (reduced) {
      setIsDark(targetDark);
      return;
    }

    playVenomMorph(targetDark);

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    // Diameter big enough that even the deepest concave valley covers every corner
    const farthest = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const size = farthest * 2.95;

    setWave({ x, y, size, targetDark, exiting: false });

    // Flip theme smoothly once the symbiote completely engulfs the viewport
    window.setTimeout(() => {
      setIsDark(targetDark);
      setWave((prev) => (prev ? { ...prev, exiting: true } : null));
    }, 980);

    // Unmount overlay cleanly after the slow dissolve finishes
    window.setTimeout(() => {
      setWave(null);
    }, 1540);
  };

  const mainFill = wave?.targetDark ? '#0B0A09' : '#F8F5EF';
  const trailFill = wave?.targetDark ? '#1E1B18' : '#EDE6D8';

  return (
    <>
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode (Venom effect)'}
        aria-pressed={isDark}
        title={isDark ? 'Switch to Light Paper' : 'Unleash Dark Mode'}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-ink-sm transition hover:-translate-y-0.5 hover:bg-mustard/50"
      >
        {isDark ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      {wave &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`fixed inset-0 z-[9990] pointer-events-none overflow-hidden ${
              wave.exiting ? 'venom-overlay-exit' : ''
            }`}
            aria-hidden="true"
          >
            {/* Leading secondary ink crest */}
            <svg
              viewBox="0 0 1000 1000"
              className="venom-wave-trail absolute"
              style={{
                left: wave.x,
                top: wave.y,
                width: wave.size,
                height: wave.size,
              }}
            >
              <path d={SYMBIOTE_PATH} fill={trailFill} />
            </svg>

            {/* Primary engulfing symbiote mass */}
            <svg
              viewBox="0 0 1000 1000"
              className="venom-wave-main absolute"
              style={{
                left: wave.x,
                top: wave.y,
                width: wave.size,
                height: wave.size,
              }}
            >
              <path d={SYMBIOTE_PATH} fill={mainFill} />
            </svg>
          </div>,
          document.body
        )}
    </>
  );
}
