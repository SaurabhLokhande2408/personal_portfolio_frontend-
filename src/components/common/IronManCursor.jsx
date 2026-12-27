import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { playRepulsorBlip } from '../../utils/sfx';

/**
 * High-contrast 60fps HTML5 <canvas> Iron Man plasma repulsor blaster.
 * On every click:
 *  1) Tilts the gauntlet cursor into its recoil firing pose (`ironman-firing`)
 *  2) Throws bold electric-blue, cyan, and gold plasma bolts visible on BOTH
 *     warm light paper (#F8F5EF) and dark mode (#100F0D).
 */
export function IronManCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = [];
    const rings = [];
    let rafId = null;
    let recoilTimer = null;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Shockwave rings & plasma core
      for (let i = rings.length - 1; i >= 0; i -= 1) {
        const r = rings[i];
        r.radius += r.speed;
        r.alpha -= r.decay;
        if (r.alpha <= 0.02) {
          rings.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, r.alpha);
        if (r.filled) {
          const grad = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, r.radius);
          grad.addColorStop(0, '#FFFFFF');
          grad.addColorStop(0.35, '#00D8FF');
          grad.addColorStop(0.7, '#0284C7');
          grad.addColorStop(1, 'rgba(2,132,199,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = r.color;
          ctx.lineWidth = r.lineWidth;
          ctx.shadowColor = r.shadow || r.color;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Flying plasma bolts (high contrast on light ivory & dark charcoal!)
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.prevX = p.x;
        p.prevY = p.y;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.945;
        p.vy *= 0.945;
        p.alpha -= p.decay;
        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        if (p.isBolt) {
          // Outer dark-blue casing for visibility on light paper
          ctx.strokeStyle = p.outerColor;
          ctx.lineWidth = p.size + 3;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.prevX - p.vx * 2.2, p.prevY - p.vy * 2.2);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          // Bright glowing core streak
          ctx.strokeStyle = p.innerColor;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(p.prevX - p.vx * 1.9, p.prevY - p.vy * 1.9);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          // White-hot tip
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.outerColor;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size + 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = p.innerColor;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (particles.length > 0 || rings.length > 0) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        rafId = null;
      }
    };

    const fire = (x, y) => {
      // 1) Tilt hand cursor into recoil firing pose for 260ms
      document.documentElement.classList.add('ironman-firing');
      if (recoilTimer) window.clearTimeout(recoilTimer);
      recoilTimer = window.setTimeout(() => {
        document.documentElement.classList.remove('ironman-firing');
      }, 260);

      // 2) Play repulsor blip
      playRepulsorBlip();

      // 3) Spawn high-contrast shockwaves & flying plasma bolts
      rings.push({ x, y, radius: 10, speed: 5.2, alpha: 0.98, decay: 0.06, filled: true });
      rings.push({ x, y, radius: 12, speed: 5.4, alpha: 1, decay: 0.036, color: '#0284C7', shadow: '#00D8FF', lineWidth: 5 });
      rings.push({ x, y, radius: 8, speed: 7.4, alpha: 0.95, decay: 0.032, color: '#D97706', shadow: '#F5C75E', lineWidth: 3 });

      const boltCount = 18;
      for (let i = 0; i < boltCount; i += 1) {
        const angle = (Math.PI * 2 * i) / boltCount + (Math.random() - 0.5) * 0.25;
        const speed = 7 + Math.random() * 10;
        const isGold = i % 3 === 0;
        particles.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 3.5 + Math.random() * 2.5,
          alpha: 1,
          decay: 0.02 + Math.random() * 0.015,
          outerColor: isGold ? '#B45309' : '#0369A1',
          innerColor: isGold ? '#FDE047' : '#67E8F9',
          isBolt: true,
        });
      }

      for (let i = 0; i < 14; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 13;
        particles.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 2.2 + Math.random() * 2.4,
          alpha: 1,
          decay: 0.016 + Math.random() * 0.012,
          outerColor: '#0369A1',
          innerColor: '#FFFFFF',
          isBolt: false,
        });
      }

      if (rafId === null) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onMouseDown = (e) => {
      fire(e.clientX, e.clientY);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });

    return () => {
      document.documentElement.classList.remove('ironman-firing');
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousedown', onMouseDown);
      if (recoilTimer) window.clearTimeout(recoilTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999999,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    />,
    document.body
  );
}
