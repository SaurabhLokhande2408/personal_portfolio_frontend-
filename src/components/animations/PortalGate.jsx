import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Bespoke physical Portal Gates sitting BETWEEN chapters.
 * Instead of tilting/warping whole rectangular sections like a slide deck,
 * these tactile architectural thresholds actually tear, part, slide, draw,
 * unlock, and curve open as you cross from one dimension into the next.
 */
export function PortalGate({ variant, label, code, accent = '#A65E4F' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Shared smooth scroll values
  const leftPart = useTransform(scrollYProgress, [0.15, 0.72], reduced ? ['0%', '0%'] : ['0%', '-42%']);
  const rightPart = useTransform(scrollYProgress, [0.15, 0.72], reduced ? ['0%', '0%'] : ['0%', '42%']);
  const drawPath = useTransform(scrollYProgress, [0.15, 0.65], reduced ? [1, 1] : [0, 1]);
  const rotateDial = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-95, 135]);
  const driftLeft = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [55, -55]);
  const driftRight = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-55, 55]);
  const markerX = useTransform(scrollYProgress, [0.12, 0.85], reduced ? ['50%', '50%'] : ['6%', '92%']);
  const raySpread = useTransform(scrollYProgress, [0.1, 0.75], reduced ? [1, 1] : [0.3, 1]);
  const arcScale = useTransform(scrollYProgress, [0.15, 0.7], reduced ? [1, 1] : [0.45, 1.05]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative z-10 w-full overflow-x-clip py-3 sm:py-5 select-none pointer-events-none"
    >
      {/* Subtle chapter threshold caption */}
      <div className="mx-auto max-w-[1480px] px-4 sm:px-8 lg:px-12 xl:px-16 mb-1.5 flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/85">
          {code} · {label}
        </span>
        <span className="h-[1px] flex-1 mx-4 border-b border-dashed border-ink/20" />
        <span
          className="h-2 w-2 rounded-full border border-ink/60"
          style={{ backgroundColor: accent }}
        />
      </div>

      {/* === 1. Deckle Torn Paper Edge (Hero -> About) === */}
      {variant === 'paperfold' && (
        <div className="relative h-12 sm:h-16 w-full overflow-hidden">
          <motion.svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            style={{ x: driftLeft }}
            className="absolute inset-0 h-full w-[112%] -left-[6%]"
          >
            <path
              d="M0 44 L80 30 L160 48 L240 28 L330 52 L420 26 L510 46 L610 22 L700 48 L790 25 L880 49 L970 29 L1070 51 L1170 26 L1270 46 L1360 32 L1440 44 L1440 80 L0 80 Z"
              fill={accent}
              fillOpacity="0.18"
            />
          </motion.svg>
          <motion.svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            style={{ x: driftRight }}
            className="absolute inset-0 h-full w-[112%] -left-[6%]"
          >
            <path
              d="M0 54 L90 38 L190 58 L290 36 L390 54 L490 34 L590 56 L690 38 L800 58 L910 34 L1020 55 L1120 38 L1220 57 L1330 36 L1440 52"
              fill="none"
              stroke="rgb(var(--c-ink))"
              strokeWidth="2"
              strokeOpacity="0.45"
            />
          </motion.svg>
        </div>
      )}

      {/* === 2. Vernier Time Ruler (About -> Journey) === */}
      {variant === 'chrono' && (
        <div className="relative mx-auto max-w-[1480px] px-4 sm:px-8 lg:px-12 xl:px-16 h-12 flex items-center">
          <div className="relative w-full h-9 border-y-[1.5px] border-ink/30 flex items-end justify-between px-2">
            {Array.from({ length: 25 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                {i % 4 === 0 && (
                  <span className="font-mono text-[8.5px] text-brown/85 mb-0.5">
                    0{Math.floor(i / 4) + 1}
                  </span>
                )}
                <span
                  className={i % 4 === 0 ? 'h-4 w-[1.5px] bg-ink/55' : 'h-2 w-[1px] bg-ink/25'}
                />
              </div>
            ))}
            {/* Sliding vernier needle */}
            <motion.div
              style={{ left: markerX }}
              className="absolute -top-2 bottom-0 flex flex-col items-center -translate-x-1/2"
            >
              <span
                className="h-3 w-3 rotate-45 border-[1.5px] border-ink"
                style={{ backgroundColor: accent }}
              />
              <span className="w-[2px] flex-1" style={{ backgroundColor: accent }} />
            </motion.div>
          </div>
        </div>
      )}

      {/* === 3. Interlocking CAD Drafting Shutter (Journey -> TechStack) === */}
      {variant === 'blueprint' && (
        <div className="relative h-12 sm:h-14 w-full overflow-hidden border-y border-ink/15">
          <motion.div
            style={{ x: leftPart }}
            className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-ink/40"
          >
            <div
              className="h-full w-full"
              style={{
                background: `repeating-linear-gradient(-45deg, transparent 0 12px, rgba(62,123,140,0.22) 12px 14px)`,
              }}
            />
          </motion.div>
          <motion.div
            style={{ x: rightPart }}
            className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-ink/40"
          >
            <div
              className="h-full w-full"
              style={{
                background: `repeating-linear-gradient(45deg, transparent 0 12px, rgba(62,123,140,0.22) 12px 14px)`,
              }}
            />
          </motion.div>
        </div>
      )}

      {/* === 4. Spider-Verse Comic Ink Gutter (TechStack -> Projects) === */}
      {variant === 'codex' && (
        <div className="relative h-12 sm:h-16 w-full overflow-hidden">
          <motion.svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <motion.path
              d="M0 16 L1440 52"
              stroke={accent}
              strokeWidth="4"
              style={{ pathLength: drawPath }}
            />
            <motion.path
              d="M0 24 L1440 60"
              stroke="rgb(var(--c-ink))"
              strokeWidth="2.5"
              strokeDasharray="18 10"
              style={{ pathLength: drawPath }}
              opacity="0.6"
            />
          </motion.svg>
        </div>
      )}

      {/* === 5. Stark Iris Aperture Blades (Projects -> Engineering) === */}
      {variant === 'telemetry' && (
        <div className="relative h-16 flex items-center justify-center">
          <div className="absolute inset-x-0 h-[1px] bg-ink/20" />
          <motion.svg
            viewBox="0 0 120 120"
            style={{ rotate: rotateDial }}
            className="relative h-16 w-16"
          >
            <circle cx="60" cy="60" r="46" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="10 6" />
            <circle cx="60" cy="60" r="30" fill="none" stroke="rgb(var(--c-ink))" strokeWidth="1.5" opacity="0.55" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <line
                key={deg}
                x1="60"
                y1="14"
                x2="78"
                y2="46"
                stroke={accent}
                strokeWidth="2"
                transform={`rotate(${deg} 60 60)`}
              />
            ))}
            <circle cx="60" cy="60" r="8" fill={accent} fillOpacity="0.35" stroke={accent} strokeWidth="2" />
          </motion.svg>
        </div>
      )}

      {/* === 6. Parting Stage Curtains (Engineering -> Leadership) === */}
      {variant === 'spotlight' && (
        <div className="relative h-12 sm:h-14 w-full overflow-hidden">
          <motion.div
            style={{ x: leftPart }}
            className="absolute inset-y-0 left-0 w-[52%] rounded-r-full border-r-2 border-ink/35"
          >
            <div
              className="h-full w-full"
              style={{
                background: 'linear-gradient(90deg, rgba(79,128,98,0.22), rgba(79,128,98,0.06))',
              }}
            />
          </motion.div>
          <motion.div
            style={{ x: rightPart }}
            className="absolute inset-y-0 right-0 w-[52%] rounded-l-full border-l-2 border-ink/35"
          >
            <div
              className="h-full w-full"
              style={{
                background: 'linear-gradient(270deg, rgba(79,128,98,0.22), rgba(79,128,98,0.06))',
              }}
            />
          </motion.div>
        </div>
      )}

      {/* === 7. Opposing Golden Chevron Track (Leadership -> Achievements) === */}
      {variant === 'kinetic' && (
        <div className="relative h-10 overflow-hidden flex flex-col justify-center gap-1.5">
          <motion.div
            style={{ x: driftLeft }}
            className="flex items-center gap-6 whitespace-nowrap font-mono text-xs font-bold tracking-widest opacity-65"
          >
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} style={{ color: accent }}>» » »</span>
            ))}
          </motion.div>
          <motion.div
            style={{ x: driftRight }}
            className="flex items-center gap-6 whitespace-nowrap font-mono text-xs font-bold tracking-widest opacity-40"
          >
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} className="text-ink">« « «</span>
            ))}
          </motion.div>
        </div>
      )}

      {/* === 8. Self-Drawing ECG / Oscilloscope Pulse (Achievements -> CodingActivity) === */}
      {variant === 'signal' && (
        <div className="relative h-14 w-full">
          <svg viewBox="0 0 1200 70" preserveAspectRatio="none" className="h-full w-full">
            <line x1="0" y1="35" x2="1200" y2="35" stroke="rgb(var(--c-ink))" strokeOpacity="0.12" strokeDasharray="4 6" />
            <motion.path
              d="M0 35 L220 35 L245 14 L268 58 L292 6 L318 62 L344 26 L365 35 L580 35 L604 18 L628 52 L652 10 L678 58 L702 35 L930 35 L958 14 L982 56 L1006 20 L1026 35 L1200 35"
              fill="none"
              stroke={accent}
              strokeWidth="2.8"
              strokeLinejoin="round"
              strokeLinecap="round"
              style={{ pathLength: drawPath }}
            />
          </svg>
        </div>
      )}

      {/* === 9. Hyperspace Warp Gate (CodingActivity -> GitHubRepos) === */}
      {variant === 'vault' && (
        <div className="relative h-14 flex items-center justify-center overflow-hidden">
          <motion.div
            style={{ scaleX: raySpread }}
            className="w-full h-full flex items-center justify-center origin-center"
          >
            <svg viewBox="0 0 1200 70" preserveAspectRatio="none" className="h-full w-full">
              {Array.from({ length: 18 }).map((_, i) => {
                const spread = (i - 8.5) * 68;
                return (
                  <line
                    key={i}
                    x1="600"
                    y1="35"
                    x2={600 + spread}
                    y2={i % 2 === 0 ? 0 : 70}
                    stroke={accent}
                    strokeWidth={i % 3 === 0 ? 1.8 : 1}
                    strokeOpacity={0.28 + (Math.abs(i - 8.5) / 18) * 0.4}
                  />
                );
              })}
              <circle cx="600" cy="35" r="5" fill={accent} />
            </svg>
          </motion.div>
        </div>
      )}

      {/* === 10. Rotating Astrolabe / Wax Seal (GitHubRepos -> Certifications) === */}
      {variant === 'seal' && (
        <div className="relative h-16 flex items-center justify-center">
          <div className="absolute inset-x-0 h-[1px] border-t border-dashed border-ink/25" />
          <motion.svg
            viewBox="0 0 90 90"
            style={{ rotate: rotateDial }}
            className="relative h-16 w-16"
          >
            <circle cx="45" cy="45" r="36" fill="rgb(var(--c-paper))" stroke={accent} strokeWidth="2.2" />
            <circle cx="45" cy="45" r="28" fill="none" stroke="rgb(var(--c-ink))" strokeWidth="1" strokeDasharray="3 4" />
            <polygon
              points="45,14 52,36 74,45 52,54 45,76 38,54 16,45 38,36"
              fill={accent}
              fillOpacity="0.28"
              stroke={accent}
              strokeWidth="1.5"
            />
          </motion.svg>
        </div>
      )}

      {/* === 11. Gravitational Light Bend (Certifications -> Learning) === */}
      {variant === 'horizon' && (
        <div className="relative h-16 overflow-hidden">
          <motion.svg
            viewBox="0 0 1200 90"
            preserveAspectRatio="none"
            style={{ scaleY: arcScale }}
            className="h-full w-full origin-bottom"
          >
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d={`M0 ${14 + i * 16} Q600 ${86 - i * 4} 1200 ${14 + i * 16}`}
                fill="none"
                stroke={accent}
                strokeWidth={i === 1 ? 2.6 : 1.4}
                strokeOpacity={0.75 - i * 0.16}
              />
            ))}
          </motion.svg>
        </div>
      )}

      {/* === 12. Expanding Concentric Sonar Waves (Learning -> Contact) === */}
      {variant === 'beacon' && (
        <div className="relative h-16 flex items-end justify-center overflow-hidden">
          <motion.svg
            viewBox="0 0 800 90"
            style={{ scale: arcScale }}
            className="h-full w-full max-w-3xl origin-bottom"
          >
            {[26, 48, 70].map((r, i) => (
              <circle
                key={r}
                cx="400"
                cy="90"
                r={r * 2.8}
                fill="none"
                stroke={accent}
                strokeWidth={i === 0 ? 2.4 : 1.4}
                strokeOpacity={0.65 - i * 0.18}
                strokeDasharray={i === 2 ? '8 8' : undefined}
              />
            ))}
            <circle cx="400" cy="86" r="5" fill={accent} />
          </motion.svg>
        </div>
      )}
    </div>
  );
}
