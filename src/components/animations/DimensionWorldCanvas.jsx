import { useEffect, useRef } from 'react';
import { DIMENSIONS } from './dimensions';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getNetworkQualitySnapshot } from '../../hooks/useNetworkQuality';

// Deterministic PRNG so worlds look artfully composed every load
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Full-viewport fixed procedural canvas behind the entire portfolio.
 * Continuously measures which dimension occupies the viewport, smoothly blends
 * both background tint and procedural world geometry across boundaries, AND reacts
 * dynamically to live scroll velocity (starfield streaks stretch, sparks surge,
 * waveforms amplify, HUD rings accelerate).
 */
export function DimensionWorldCanvas() {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const saveData = getNetworkQualitySnapshot().isSlow;
    const countScale = saveData ? 0.45 : 1;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, saveData ? 1 : 1.5);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, saveData ? 1 : 1.5);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Pre-generate particle pools once (zero per-frame allocations)
    const rand = mulberry32(24082005);

    const motes = Array.from({ length: Math.round(42 * countScale) }, () => ({
      x: rand(),
      y: rand(),
      r: 1 + rand() * 2.4,
      vx: (rand() - 0.5) * 0.015,
      vy: -0.008 - rand() * 0.016,
      phase: rand() * Math.PI * 2,
    }));

    const origami = Array.from({ length: Math.round(16 * countScale) }, () => ({
      x: rand(),
      y: rand(),
      size: 16 + rand() * 34,
      rot: rand() * Math.PI * 2,
      vrot: (rand() - 0.5) * 0.25,
      driftX: (rand() - 0.5) * 0.018,
      driftY: (rand() - 0.5) * 0.012,
      flip: rand() * Math.PI * 2,
    }));

    const stars = Array.from({ length: Math.round(90 * countScale) }, () => ({
      angle: rand() * Math.PI * 2,
      dist: 0.05 + rand() * 0.95,
      speed: 0.15 + rand() * 0.48,
      size: 0.9 + rand() * 1.9,
    }));

    const halftone = Array.from({ length: Math.round(30 * countScale) }, () => ({
      x: rand(),
      y: rand(),
      r: 2.5 + rand() * 7.5,
      drift: (rand() - 0.5) * 0.012,
      alt: rand() > 0.5,
    }));

    const sparks = Array.from({ length: Math.round(36 * countScale) }, () => ({
      x: rand(),
      y: rand(),
      len: 18 + rand() * 68,
      speed: 0.08 + rand() * 0.24,
      row: rand(),
    }));

    // Cached section bounds (updated on resize & periodically so scrolling stays zero-jank)
    let sectionCenters = [];
    const measureSections = () => {
      const sy = window.scrollY;
      sectionCenters = DIMENSIONS.map((d) => {
        const el = document.getElementById(d.id);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {
          dim: d,
          top: rect.top + sy,
          bottom: rect.bottom + sy,
          mid: rect.top + sy + rect.height / 2,
        };
      }).filter(Boolean);
    };
    measureSections();

    const weights = new Float32Array(DIMENSIONS.length);
    weights[0] = 1;

    let lastScrollY = window.scrollY;
    let smoothVel = 0;
    let t = 0;
    let lastNow = performance.now();
    let rafId = null;
    let hidden = document.hidden;
    let measureTick = 0;

    // Parse rgb string helper
    const parseRgb = (s) => s.split(',').map(Number);

    const drawWorld = (idx, alpha, nowSec, vel, isDark, sy) => {
      if (alpha < 0.018) return;
      const d = DIMENSIONS[idx];
      const [ar, ag, ab] = parseRgb(isDark ? d.darkRgb : d.accentRgb);
      const inkRgb = isDark ? '246, 242, 234' : '36, 35, 33';
      const boost = Math.min(2.6, 1 + Math.abs(vel) * 0.045);

      ctx.save();
      ctx.globalAlpha = alpha;

      switch (d.world) {
        case 'origin': {
          // Warm diagonal sunlit beams + floating sketchbook dust motes
          for (let i = 0; i < 3; i += 1) {
            const xBase = w * (0.28 + i * 0.25) + Math.sin(nowSec * 0.18 + i) * 32;
            const grad = ctx.createLinearGradient(xBase - 140, 0, xBase + 180, h);
            grad.addColorStop(0, `rgba(${ar},${ag},${ab},${isDark ? 0.08 : 0.13})`);
            grad.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(xBase - 80, 0);
            ctx.lineTo(xBase + 95, 0);
            ctx.lineTo(xBase + 340, h);
            ctx.lineTo(xBase + 90, h);
            ctx.closePath();
            ctx.fill();
          }
          ctx.fillStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.55 : 0.5})`;
          for (const m of motes) {
            const px = ((m.x + nowSec * m.vx) % 1 + 1) % 1 * w;
            const py = ((m.y + nowSec * m.vy - sy * 0.00015) % 1 + 1) % 1 * h;
            const twinkle = 0.55 + 0.45 * Math.sin(nowSec * 1.4 + m.phase);
            ctx.beginPath();
            ctx.arc(px, py, m.r * twinkle, 0, Math.PI * 2);
            ctx.fill();
          }
          break;
        }

        case 'paperfold': {
          // Floating folded origami triangles with delicate ink crease lines
          ctx.strokeStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.42 : 0.48})`;
          ctx.lineWidth = 1.2;
          for (const o of origami) {
            const px = ((o.x + nowSec * o.driftX) % 1 + 1) % 1 * w;
            const py = ((o.y + nowSec * o.driftY - (sy * 0.00022)) % 1 + 1) % 1 * h;
            const rot = o.rot + nowSec * o.vrot + vel * 0.002;
            const fold = Math.cos(nowSec * 0.65 + o.flip);
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(rot);
            ctx.fillStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.07 : 0.09})`;
            ctx.beginPath();
            ctx.moveTo(0, -o.size);
            ctx.lineTo(o.size * 0.9 * fold, o.size * 0.65);
            ctx.lineTo(-o.size * 0.8, o.size * 0.5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            // Center fold crease
            ctx.beginPath();
            ctx.moveTo(0, -o.size);
            ctx.lineTo(o.size * 0.08 * fold, o.size * 0.58);
            ctx.stroke();
            ctx.restore();
          }
          break;
        }

        case 'chrono': {
          // Interstellar tesseract: vertical luminous memory strings + perspective horizon rays
          const cx = w * 0.5;
          const cy = h * 0.46;
          ctx.strokeStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.22 : 0.24})`;
          ctx.lineWidth = 1;
          const cols = Math.round(14 * countScale) + 4;
          for (let i = 0; i < cols; i += 1) {
            const ratio = i / (cols - 1);
            const xTop = cx + (ratio - 0.5) * w * 1.45;
            const shift = Math.sin(nowSec * 0.4 + i * 0.9) * 14;
            ctx.beginPath();
            ctx.moveTo(xTop + shift, 0);
            ctx.lineTo(cx + (ratio - 0.5) * w * 0.92, h);
            ctx.stroke();
          }
          // Drifting horizontal time bars
          const bars = 8;
          for (let j = 0; j < bars; j += 1) {
            const p = ((j / bars + nowSec * 0.055 * boost + sy * 0.00025) % 1);
            const y = cy + (p * p) * (h * 0.58) * (j % 2 === 0 ? 1 : -0.82);
            ctx.strokeStyle = `rgba(${ar},${ag},${ab},${(1 - p) * (isDark ? 0.28 : 0.25)})`;
            ctx.lineWidth = 1 + (1 - p) * 1.2;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
          }
          break;
        }

        case 'blueprint': {
          // Living CAD drafting board with snapping coordinate crosshairs & ticks
          const step = 48;
          const offY = (-sy * 0.14) % step;
          ctx.strokeStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.14 : 0.16})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          for (let x = 0; x <= w; x += step) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
          }
          for (let y = offY; y <= h; y += step) {
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
          }
          ctx.stroke();

          // Snapping CAD crosshair targets
          const tx = Math.floor((0.5 + 0.34 * Math.sin(nowSec * 0.45)) * w / step) * step;
          const ty = Math.floor((0.5 + 0.28 * Math.cos(nowSec * 0.38)) * h / step) * step + offY;
          ctx.strokeStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.46 : 0.45})`;
          ctx.lineWidth = 1.2;
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.moveTo(tx, 0);
          ctx.lineTo(tx, h);
          ctx.moveTo(0, ty);
          ctx.lineTo(w, ty);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.arc(tx, ty, 18, 0, Math.PI * 2);
          ctx.stroke();
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.65 : 0.6})`;
          ctx.fillText(`X:${Math.round(tx)} Y:${Math.round(ty)}`, tx + 24, ty - 8);
          break;
        }

        case 'codex': {
          // Spider-Verse comic halftone speckles & subtle chromatic red/cyan offset dots
          for (const pt of halftone) {
            const px = ((pt.x + nowSec * pt.drift) % 1 + 1) % 1 * w;
            const py = ((pt.y - sy * 0.00018) % 1 + 1) % 1 * h;
            const pulse = 0.85 + 0.2 * Math.sin(nowSec * 1.5 + pt.x * 12);
            const rad = pt.r * pulse;
            if (pt.alt) {
              ctx.fillStyle = `rgba(224,92,82,${isDark ? 0.14 : 0.12})`;
              ctx.beginPath();
              ctx.arc(px - 2.5, py, rad, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = `rgba(76,178,204,${isDark ? 0.13 : 0.11})`;
              ctx.beginPath();
              ctx.arc(px + 2.5, py, rad, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.fillStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.22 : 0.19})`;
            ctx.beginPath();
            ctx.arc(px, py, rad * 0.72, 0, Math.PI * 2);
            ctx.fill();
          }
          // Subtle diagonal comic action strokes at corners
          ctx.strokeStyle = `rgba(${inkRgb},${isDark ? 0.09 : 0.08})`;
          ctx.lineWidth = 1.6;
          for (let i = 0; i < 6; i += 1) {
            const y = h * (0.08 + i * 0.16);
            ctx.beginPath();
            ctx.moveTo(w - 110 + (i % 2) * 28, y);
            ctx.lineTo(w, y - 38);
            ctx.stroke();
          }
          break;
        }

        case 'telemetry': {
          // Rotating Stark Arc-Reactor HUD concentric rings & radar sweep
          const cx = w * 0.76;
          const cy = h * 0.44;
          const maxR = Math.min(w, h) * 0.44;
          const spin = nowSec * 0.18 + sy * 0.0012;

          for (let k = 0; k < 4; k += 1) {
            const r = maxR * (0.34 + k * 0.21);
            ctx.strokeStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.26 - k * 0.04 : 0.24 - k * 0.04})`;
            ctx.lineWidth = k === 1 ? 2 : 1.1;
            ctx.setLineDash(k % 2 === 0 ? [12, 8] : [3, 6]);
            ctx.beginPath();
            ctx.arc(cx, cy, r, spin * (k % 2 === 0 ? 1 : -0.7), spin * (k % 2 === 0 ? 1 : -0.7) + Math.PI * 1.55);
            ctx.stroke();
          }
          ctx.setLineDash([]);

          // Soft radar sweep wedge
          const sweepGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
          sweepGrad.addColorStop(0, `rgba(${ar},${ag},${ab},${isDark ? 0.16 : 0.12})`);
          sweepGrad.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
          ctx.fillStyle = sweepGrad;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, maxR, spin * 1.6, spin * 1.6 + 0.55);
          ctx.closePath();
          ctx.fill();
          break;
        }

        case 'spotlight': {
          // Dual volumetric warm/emerald stage spotlight cones
          const swingL = Math.sin(nowSec * 0.35) * w * 0.08;
          const swingR = Math.cos(nowSec * 0.31) * w * 0.08;

          const drawCone = (ox, tx) => {
            const g = ctx.createLinearGradient(ox, 0, tx, h);
            g.addColorStop(0, `rgba(${ar},${ag},${ab},${isDark ? 0.18 : 0.15})`);
            g.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.moveTo(ox - 24, 0);
            ctx.lineTo(ox + 24, 0);
            ctx.lineTo(tx + w * 0.24, h);
            ctx.lineTo(tx - w * 0.24, h);
            ctx.closePath();
            ctx.fill();
          };
          drawCone(w * 0.18, w * 0.38 + swingL);
          drawCone(w * 0.82, w * 0.62 + swingR);
          break;
        }

        case 'kinetic': {
          // Golden horizontal speed lines + rising celebratory sparks reacting to scroll velocity
          for (const sp of sparks) {
            const y = sp.row * h;
            const x = ((sp.x + nowSec * sp.speed * boost) % 1.2 - 0.1) * w;
            const len = sp.len * boost;
            const g = ctx.createLinearGradient(x - len, y, x, y);
            g.addColorStop(0, `rgba(${ar},${ag},${ab},0)`);
            g.addColorStop(1, `rgba(${ar},${ag},${ab},${isDark ? 0.42 : 0.36})`);
            ctx.strokeStyle = g;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(x - len, y);
            ctx.lineTo(x, y);
            ctx.stroke();
          }
          break;
        }

        case 'signal': {
          // Live oscillating oscilloscope sine waveforms gliding across the viewport
          for (let wave = 0; wave < 3; wave += 1) {
            const baseY = h * (0.3 + wave * 0.2);
            const amp = (18 + wave * 12) * Math.min(2.1, boost);
            const freq = 0.0045 + wave * 0.0018;
            const speed = nowSec * (1.2 + wave * 0.45);
            ctx.strokeStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.34 - wave * 0.06 : 0.28 - wave * 0.05})`;
            ctx.lineWidth = wave === 1 ? 2.2 : 1.3;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 14) {
              const y =
                baseY +
                Math.sin(x * freq + speed) * amp +
                Math.cos(x * freq * 2.1 - speed * 0.7) * (amp * 0.35);
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
          break;
        }

        case 'vault': {
          // Velocity-reactive Hyperdrive warp starfield radiating from center
          const cx = w * 0.5;
          const cy = h * 0.5;
          const maxDist = Math.hypot(cx, cy);
          for (const st of stars) {
            const d0 = ((st.dist + nowSec * st.speed * 0.14 * boost + sy * 0.00018) % 1);
            const streak = 0.015 + d0 * 0.055 * boost;
            const d1 = Math.min(1.05, d0 + streak);
            const x0 = cx + Math.cos(st.angle) * d0 * maxDist;
            const y0 = cy + Math.sin(st.angle) * d0 * maxDist;
            const x1 = cx + Math.cos(st.angle) * d1 * maxDist;
            const y1 = cy + Math.sin(st.angle) * d1 * maxDist;
            ctx.strokeStyle = `rgba(${ar},${ag},${ab},${d0 * (isDark ? 0.62 : 0.46)})`;
            ctx.lineWidth = st.size * (0.5 + d0 * 0.7);
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.stroke();
          }
          break;
        }

        case 'seal': {
          // Guilloche brass astrolabe rosette rotating with scroll
          const cx = w * 0.24;
          const cy = h * 0.52;
          const baseR = Math.min(w, h) * 0.38;
          const spin = nowSec * 0.08 + sy * 0.0009;
          ctx.strokeStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.25 : 0.24})`;
          ctx.lineWidth = 1.1;
          for (let i = 0; i < 3; i += 1) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(spin * (i % 2 === 0 ? 1 : -1));
            ctx.beginPath();
            const r = baseR * (0.55 + i * 0.22);
            const lobes = 12 + i * 4;
            for (let a = 0; a <= Math.PI * 2 + 0.05; a += 0.05) {
              const rr = r + Math.sin(a * lobes) * 8;
              const px = Math.cos(a) * rr;
              const py = Math.sin(a) * rr;
              if (a === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();
            ctx.restore();
          }
          break;
        }

        case 'horizon': {
          // Gargantua gravitational lensing photon arcs curving around bottom-left
          const cx = w * 0.26;
          const cy = h * 0.58;
          for (let r = 90; r <= Math.min(w, h) * 0.7; r += 46) {
            ctx.strokeStyle = `rgba(${ar},${ag},${ab},${Math.max(0.05, 0.34 - r / 1400)})`;
            ctx.lineWidth = r < 220 ? 2 : 1.1;
            ctx.beginPath();
            ctx.ellipse(
              cx,
              cy,
              r * 1.45,
              r * 0.34,
              -0.14 + Math.sin(nowSec * 0.25 + r * 0.01) * 0.02,
              0,
              Math.PI * 2
            );
            ctx.stroke();
          }
          // Upper gravitational lensing crown
          ctx.strokeStyle = `rgba(${ar},${ag},${ab},${isDark ? 0.32 : 0.26})`;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(cx, cy, 130, Math.PI * 1.05, Math.PI * 1.95);
          ctx.stroke();
          break;
        }

        case 'beacon': {
          // Expanding concentric radio/sonar signal rings from bottom-center
          const cx = w * 0.5;
          const cy = h * 0.92;
          const maxR = Math.max(w, h) * 0.85;
          for (let i = 0; i < 5; i += 1) {
            const p = ((i / 5 + nowSec * 0.14) % 1);
            ctx.strokeStyle = `rgba(${ar},${ag},${ab},${(1 - p) * (isDark ? 0.38 : 0.32)})`;
            ctx.lineWidth = 1.8 - p * 0.8;
            ctx.beginPath();
            ctx.arc(cx, cy, p * maxR, Math.PI, Math.PI * 2);
            ctx.stroke();
          }
          break;
        }

        default:
          break;
      }

      ctx.restore();
    };

    const renderFrame = (now) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      t += reduced ? 0 : dt;

      const sy = window.scrollY;
      const instVel = dt > 0 ? (sy - lastScrollY) / dt / 120 : 0;
      lastScrollY = sy;
      smoothVel += (instVel - smoothVel) * 0.14;

      // Refresh section bounds occasionally for lazy-loaded sections
      measureTick += 1;
      if (measureTick % 45 === 0) measureSections();

      const viewMid = sy + h * 0.48;
      const isDark = document.documentElement.classList.contains('dark');

      // Compute smooth blended weight per dimension
      let total = 0;
      for (let i = 0; i < DIMENSIONS.length; i += 1) weights[i] = 0;
      for (const sec of sectionCenters) {
        const idx = DIMENSIONS.findIndex((d) => d.id === sec.dim.id);
        if (idx === -1) continue;
        const dist = Math.abs(viewMid - sec.mid);
        const span = Math.max(h * 0.82, (sec.bottom - sec.top) * 0.62);
        const wgt = Math.max(0, 1 - dist / (span * 1.15));
        const smoothW = wgt * wgt * (3 - 2 * wgt);
        weights[idx] = smoothW;
        total += smoothW;
      }
      if (total <= 0.001) {
        weights[0] = 1;
        total = 1;
      }

      // Blend full-viewport world tint color smoothly!
      let tr = 0;
      let tg = 0;
      let tb = 0;
      for (let i = 0; i < DIMENSIONS.length; i += 1) {
        if (weights[i] <= 0.001) continue;
        const nw = weights[i] / total;
        const [r, g, b] = parseRgb(isDark ? DIMENSIONS[i].tintDark : DIMENSIONS[i].tintLight);
        tr += r * nw;
        tg += g * nw;
        tb += b * nw;
      }

      ctx.clearRect(0, 0, w, h);
      // Soft atmospheric wash over base paper so each world genuinely changes the room's color temperature
      ctx.fillStyle = `rgba(${Math.round(tr)},${Math.round(tg)},${Math.round(tb)},${isDark ? 0.72 : 0.68})`;
      ctx.fillRect(0, 0, w, h);

      // Render top active worlds blended together
      for (let i = 0; i < DIMENSIONS.length; i += 1) {
        const nw = weights[i] / total;
        if (nw > 0.04) {
          drawWorld(i, nw, t, smoothVel, isDark, sy);
        }
      }

      if (!reduced && !hidden) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onVisibility = () => {
      hidden = document.hidden;
      if (!hidden && !reduced && rafId === null) {
        lastNow = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      } else if (hidden && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onScrollStatic = () => {
      if (reduced) renderFrame(performance.now());
    };

    const onResize = () => {
      resize();
      measureSections();
      if (reduced) renderFrame(performance.now());
    };

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    if (reduced) window.addEventListener('scroll', onScrollStatic, { passive: true });

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      if (reduced) window.removeEventListener('scroll', onScrollStatic);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
