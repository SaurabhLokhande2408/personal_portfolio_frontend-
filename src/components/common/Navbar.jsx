import { useEffect, useRef, useState } from 'react';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import { personal } from '../../data/personal';
import { VenomToggle } from './VenomToggle';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { isSfxEnabled, setSfxEnabled, playClickPop, playNavTap, playHoverTick } from '../../utils/sfx';

// Exact top-to-bottom scroll order matching Home.jsx.
// Index 0 is the Hero brand ("Saurabh Lokhande"), indices 1..8 are nav chapters.
const NAV_ITEMS = [
  { id: 'about', label: 'About', sections: ['about'] },
  { id: 'journey', label: 'Journey', sections: ['journey'] },
  { id: 'stack', label: 'Stack', sections: ['stack'] },
  { id: 'projects', label: 'Work', sections: ['projects', 'engineering'] },
  { id: 'leadership', label: 'Community', sections: ['leadership', 'achievements'] },
  { id: 'activity', label: 'Streaks', sections: ['activity'] },
  { id: 'repos', label: 'Repos', sections: ['repos'] },
  { id: 'certifications', label: 'Certs', sections: ['certifications', 'learning'] },
];

const TRACKED_TARGETS = [
  { id: 'hero', sections: ['hero'] },
  ...NAV_ITEMS,
  { id: 'contact', sections: ['contact'] },
];

const MOBILE_CHAPTERS = [
  { id: 'hero', label: 'Cover' },
  ...NAV_ITEMS.map(({ id, label }) => ({ id, label })),
  { id: 'contact', label: 'Connect' },
];

/**
 * Computes a continuous floating-point index along TRACKED_TARGETS
 * (0 = "Saurabh Lokhande" brand on Hero, 1 = "About", ... 8 = "Certs").
 */
function computeScrollNavProgress() {
  const scrollY = window.scrollY;
  const focusLine = scrollY + window.innerHeight * 0.34;

  const anchors = TRACKED_TARGETS.map((item) => {
    const first = document.getElementById(item.sections[0]);
    const last = document.getElementById(item.sections[item.sections.length - 1]) || first;
    if (!first) return null;
    const fRect = first.getBoundingClientRect();
    const lRect = last.getBoundingClientRect();
    return {
      top: fRect.top + scrollY,
      bottom: lRect.bottom + scrollY,
    };
  });

  for (let i = 0; i < anchors.length; i += 1) {
    const curr = anchors[i];
    if (!curr) continue;
    const next = anchors.slice(i + 1).find(Boolean);
    const nextTop = next ? next.top : curr.bottom;

    if (focusLine <= nextTop) {
      const span = Math.max(120, nextTop - curr.top);
      const frac = Math.min(1, Math.max(0, (focusLine - curr.top) / span));
      // Sticky dwell at start of each section so the slime visibly resists leaving!
      const sticky = frac < 0.28 ? 0 : (frac - 0.28) / 0.72;
      const eased = sticky * sticky * (3 - 2 * sticky);
      const nextIdx = next ? anchors.indexOf(next) : i;
      const continuous = i + (nextIdx - i) * eased;
      return {
        progress: continuous,
        activeIdx: frac > 0.72 && next ? nextIdx : i,
      };
    }
  }

  return { progress: TRACKED_TARGETS.length - 1, activeIdx: TRACKED_TARGETS.length - 1 };
}

export function Navbar() {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [sfxOn, setSfxOn] = useState(() => isSfxEnabled());

  const navRef = useRef(null);
  const brandRef = useRef(null);
  const brandNameRef = useRef(null);
  const brandSubRef = useRef(null);
  const brandBadgeRef = useRef(null);
  const btnRefs = useRef([]);
  const sfxBtnRef = useRef(null);
  const themeBtnRef = useRef(null);
  const contactBtnRef = useRef(null);
  const slimeLayerRef = useRef(null);
  const blobRefs = useRef([]); // [lead, bridge1, mid, bridge2, tail]
  const tendrilRefs = useRef([]); // [base, mid, tip] gooey splash shooting to SFX / Theme
  const fireTendrilRef = useRef(() => {});
  const lockContactRef = useRef(() => {});

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    setSfxEnabled(next);
    if (next) playClickPop();
    fireTendrilRef.current('sfx');
  };

  useEffect(() => {
    let targetRects = []; // index 0 = brand, indices 1..8 = nav buttons, index 9 = Contact button
    let actionRects = { sfx: null, theme: null, contact: null };

    const measureRect = (el, base, padX = 0, padY = 0) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return null;
      return {
        x: r.left - base.left - padX,
        w: r.width + padX * 2,
        h: r.height + padY * 2,
      };
    };

    const measureTargets = () => {
      const nav = navRef.current;
      if (!nav) return;
      const base = nav.getBoundingClientRect();

      const rects = [];
      // Target 0: Brand link ("SL + Saurabh Lokhande") with comfy padding
      const br = measureRect(brandRef.current, base, 8, 5);
      rects.push(br ? { ...br, isBrand: true } : { x: 0, w: 180, h: 46, isBrand: true });

      // Targets 1..8: Nav buttons
      btnRefs.current.forEach((btn) => {
        const r = measureRect(btn, base, 0, 0);
        rects.push(r ? { ...r, isBrand: false } : { x: 0, w: 68, h: 34, isBrand: false });
      });

      // Measure action buttons (SFX, Theme, Contact)
      const sfxR = measureRect(sfxBtnRef.current, base, 4, 4);
      const themeR = measureRect(themeBtnRef.current, base, 4, 4);
      const contactR = measureRect(contactBtnRef.current, base, 6, 5);
      actionRects = { sfx: sfxR, theme: themeR, contact: contactR };

      // Target 9: Contact button (so the entire slime wraps Contact when on #contact!)
      rects.push(
        contactR
          ? { ...contactR, isBrand: false, isContact: true }
          : rects[rects.length - 1]
      );

      targetRects = rects;
    };

    measureTargets();
    window.addEventListener('resize', measureTargets, { passive: true });
    if (document.fonts?.ready) {
      document.fonts.ready.then(measureTargets).catch(() => {});
    }

    // Exact same 5-node viscous slime spring chain (unchanged physics & color)
    const nodes = [
      { x: 0, w: 180, h: 46, vx: 0, vw: 0, vh: 0, k: 0.068, d: 0.72, baseScaleY: 1.0 },   // lead
      { x: 0, w: 180, h: 46, vx: 0, vw: 0, vh: 0, k: 0.044, d: 0.76, baseScaleY: 0.94 },  // bridge1
      { x: 0, w: 180, h: 46, vx: 0, vw: 0, vh: 0, k: 0.030, d: 0.79, baseScaleY: 0.88 },  // mid belly
      { x: 0, w: 180, h: 46, vx: 0, vw: 0, vh: 0, k: 0.020, d: 0.82, baseScaleY: 0.84 },  // bridge2
      { x: 0, w: 180, h: 46, vx: 0, vw: 0, vh: 0, k: 0.013, d: 0.84, baseScaleY: 0.96 },  // sticky tail
    ];

    // 3-node elastic slime tendril that shoots a small droplet to SFX / Theme buttons
    const tendril = {
      active: false,
      targetKey: null, // 'sfx' | 'theme'
      startTime: 0,
      holdMs: 420,
      totalMs: 920,
      nodes: [
        { cx: 0, w: 28, h: 20, vcx: 0, vw: 0, vh: 0, k: 0.14, d: 0.72 }, // base near main pill
        { cx: 0, w: 22, h: 14, vcx: 0, vw: 0, vh: 0, k: 0.12, d: 0.74 }, // stretchy filament bridge
        { cx: 0, w: 42, h: 42, vcx: 0, vw: 0, vh: 0, k: 0.17, d: 0.70 }, // droplet hugging button
      ],
    };

    let targetX = targetRects[0]?.x ?? 0;
    let targetW = targetRects[0]?.w ?? 180;
    let targetH = targetRects[0]?.h ?? 46;
    let contactLockUntil = 0;
    let initialized = false;
    let lastActiveId = 'hero';
    let rafId = null;

    fireTendrilRef.current = (key) => {
      if (reduced || window.innerWidth < 1024) return;
      measureTargets();
      if (!actionRects[key]) return;
      const originX = nodes[0].x + nodes[0].w * 0.5;
      if (!tendril.active) {
        tendril.nodes.forEach((tn) => {
          tn.cx = originX;
          tn.vcx = 0;
          tn.w = 24;
          tn.h = 18;
        });
      }
      tendril.active = true;
      tendril.targetKey = key;
      tendril.startTime = performance.now();
    };

    lockContactRef.current = () => {
      measureTargets();
      contactLockUntil = performance.now() + 1400;
      const ct = targetRects[targetRects.length - 1];
      if (ct) {
        targetX = ct.x;
        targetW = ct.w;
        targetH = ct.h;
      }
    };

    const getTargetForProgress = (p) => {
      if (!targetRects.length) return { x: 0, w: 180, h: 46 };
      const clamped = Math.max(0, Math.min(targetRects.length - 1, p));
      const i0 = Math.floor(clamped);
      const i1 = Math.min(targetRects.length - 1, i0 + 1);
      const f = clamped - i0;
      const a = targetRects[i0];
      const b = targetRects[i1];
      return {
        x: a.x + (b.x - a.x) * f,
        w: a.w + (b.w - a.w) * f,
        h: a.h + (b.h - a.h) * f,
      };
    };

    const updateTargetFromScroll = () => {
      // Snap detection for the very bottom of the page so Contact lights up reliably
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      const raw = computeScrollNavProgress();
      const progress = nearBottom ? TRACKED_TARGETS.length - 1 : raw.progress;
      const activeIdx = nearBottom ? TRACKED_TARGETS.length - 1 : raw.activeIdx;

      const nextId = TRACKED_TARGETS[activeIdx]?.id || 'hero';
      if (nextId !== lastActiveId) {
        lastActiveId = nextId;
        setActiveId(nextId);
      }

      if (!targetRects.length || targetRects[1]?.w === 0) measureTargets();

      // If user clicked Contact, keep the entire slime targeting Contact during the smooth scroll
      if (performance.now() < contactLockUntil && actionRects.contact) {
        targetX = actionRects.contact.x;
        targetW = actionRects.contact.w;
        targetH = actionRects.contact.h;
      } else {
        const t = getTargetForProgress(progress);
        targetX = t.x;
        targetW = t.w;
        targetH = t.h;
      }

      if (!initialized && targetRects.length) {
        initialized = true;
        nodes.forEach((n) => {
          n.x = targetX;
          n.w = targetW;
          n.h = targetH;
        });
      }
    };

    const step = (now) => {
      // Only show slime on desktop where the nav bar is visible
      const isDesktop = window.innerWidth >= 1024;
      if (slimeLayerRef.current) {
        slimeLayerRef.current.style.opacity = isDesktop ? '1' : '0';
      }

      // Subtle elastic tug on the main slime when a tendril shoots toward SFX or Theme
      let pullBiasX = 0;
      if (tendril.active && isDesktop) {
        const age = now - tendril.startTime;
        const btnR = actionRects[tendril.targetKey];
        if (btnR && age < tendril.holdMs) {
          const dir = btnR.x + btnR.w * 0.5 > targetX + targetW * 0.5 ? 1 : -1;
          pullBiasX = dir * 12;
        }
      }

      if (reduced) {
        nodes.forEach((n) => {
          n.x = targetX;
          n.w = targetW;
          n.h = targetH;
          n.vx = 0;
          n.vw = 0;
          n.vh = 0;
        });
      } else {
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          const pullX = i === 0 ? targetX + pullBiasX : nodes[i - 1].x;
          const pullW = i === 0 ? targetW : nodes[i - 1].w;
          const pullH = i === 0 ? targetH : nodes[i - 1].h;

          n.vx = (n.vx + (pullX - n.x) * n.k) * n.d;
          n.vw = (n.vw + (pullW - n.w) * n.k) * n.d;
          n.vh = (n.vh + (pullH - n.h) * n.k) * n.d;
          n.x += n.vx;
          n.w += n.vw;
          n.h += n.vh;
        }
      }

      const lead = nodes[0];
      const tail = nodes[nodes.length - 1];
      const stretch = Math.abs(lead.x + lead.w * 0.5 - (tail.x + tail.w * 0.5));
      const thinFactor = Math.min(0.36, stretch / 220);

      for (let i = 0; i < nodes.length; i += 1) {
        const el = blobRefs.current[i];
        if (!el) continue;
        const n = nodes[i];

        const isMiddle = i === 1 || i === 2 || i === 3;
        const scaleY = reduced
          ? 1
          : isMiddle
          ? Math.max(0.56, n.baseScaleY - thinFactor * (i === 2 ? 1.15 : 0.78))
          : 1 + Math.min(0.08, Math.abs(n.vx) * 0.008);

        const hPx = Math.max(24, n.h);
        el.style.transform = `translate3d(${n.x.toFixed(2)}px, -50%, 0) scaleY(${scaleY.toFixed(3)})`;
        el.style.width = `${Math.max(22, n.w).toFixed(2)}px`;
        el.style.height = `${hPx.toFixed(2)}px`;
      }

      // === Elastic Tendril Droplet shooting to SFX / Theme button ===
      const mainCenterX = lead.x + lead.w * 0.5;
      const mainEdgeRight = lead.x + lead.w - 10;
      if (tendril.active && isDesktop && !reduced) {
        const age = now - tendril.startTime;
        const btnR = actionRects[tendril.targetKey];
        const extending = Boolean(btnR) && age < tendril.holdMs;

        const destCx = extending ? btnR.x + btnR.w * 0.5 : mainCenterX;
        const destW = extending ? btnR.w + 2 : 18;
        const destH = extending ? btnR.h + 2 : 16;

        const anchorCx = extending ? Math.min(mainEdgeRight + 16, destCx - 16) : mainCenterX;
        const midCx = extending ? (anchorCx + destCx) * 0.5 : mainCenterX;
        const span = Math.abs(destCx - anchorCx);
        const midScaleY = extending ? Math.max(0.32, 0.72 - span / 900) : 0.8;

        const targets = [
          { cx: anchorCx, w: extending ? 28 : 16, h: extending ? 20 : 14, sy: extending ? 0.68 : 0.7 },
          { cx: midCx, w: extending ? Math.max(26, span * 0.42) : 14, h: extending ? 16 : 12, sy: midScaleY },
          { cx: destCx, w: destW, h: destH, sy: 1 },
        ];

        for (let i = 0; i < 3; i += 1) {
          const tn = tendril.nodes[i];
          const tg = targets[i];
          tn.vcx = (tn.vcx + (tg.cx - tn.cx) * tn.k) * tn.d;
          tn.vw = (tn.vw + (tg.w - tn.w) * tn.k) * tn.d;
          tn.vh = (tn.vh + (tg.h - tn.h) * tn.k) * tn.d;
          tn.cx += tn.vcx;
          tn.w += tn.vw;
          tn.h += tn.vh;

          const el = tendrilRefs.current[i];
          if (el) {
            const left = tn.cx - tn.w * 0.5;
            const fade = age > tendril.totalMs - 140 ? Math.max(0, (tendril.totalMs - age) / 140) : 1;
            el.style.opacity = fade.toFixed(2);
            el.style.transform = `translate3d(${left.toFixed(2)}px, -50%, 0) scaleY(${tg.sy.toFixed(3)})`;
            el.style.width = `${Math.max(12, tn.w).toFixed(2)}px`;
            el.style.height = `${Math.max(12, tn.h).toFixed(2)}px`;
          }
        }

        if (age >= tendril.totalMs) {
          tendril.active = false;
          for (let i = 0; i < 3; i += 1) {
            const el = tendrilRefs.current[i];
            if (el) el.style.opacity = '0';
          }
        }
      } else {
        for (let i = 0; i < 3; i += 1) {
          const el = tendrilRefs.current[i];
          if (el) el.style.opacity = '0';
        }
      }

      // Compute continuous submerged span for crisp color inversion (light & dark mode)
      const coverLeft = Math.min(nodes[0].x, nodes[2].x);
      const coverRight = Math.max(nodes[0].x + nodes[0].w, nodes[2].x + nodes[2].w);
      const isDark = document.documentElement.classList.contains('dark');

      // Brand name ("Saurabh Lokhande") text optimization when sitting inside the black slime
      if (isDesktop && targetRects[0]) {
        const br = targetRects[0];
        const bOverlap = Math.max(0, Math.min(br.x + br.w, coverRight) - Math.max(br.x, coverLeft));
        const bRatio = br.w > 0 ? bOverlap / br.w : 0;
        const brandSubmerged = bRatio > 0.35;

        if (brandNameRef.current) {
          brandNameRef.current.style.color = brandSubmerged ? 'rgb(var(--c-paper))' : '';
        }
        if (brandSubRef.current) {
          // Warm gold in light mode (against dark slime), rich brown in dark mode (against ivory slime)
          brandSubRef.current.style.color = brandSubmerged
            ? isDark
              ? '#5D4037'
              : '#E4BE68'
            : '';
        }
        if (brandBadgeRef.current) {
          // Crisp light border when SL badge sits on dark ink slime so it pops cleanly
          brandBadgeRef.current.style.borderColor =
            brandSubmerged && !isDark ? 'rgb(var(--c-mustard))' : '';
          brandBadgeRef.current.style.boxShadow =
            brandSubmerged && !isDark ? '0 0 0 1px rgba(228,190,104,0.22)' : '';
        }
      } else {
        if (brandNameRef.current) brandNameRef.current.style.color = '';
        if (brandSubRef.current) brandSubRef.current.style.color = '';
        if (brandBadgeRef.current) {
          brandBadgeRef.current.style.borderColor = '';
          brandBadgeRef.current.style.boxShadow = '';
        }
      }

      // Nav chapter buttons color inversion
      for (let i = 0; i < btnRefs.current.length; i += 1) {
        const btn = btnRefs.current[i];
        const br = targetRects[i + 1];
        if (!btn || !br) continue;
        const overlap = Math.max(0, Math.min(br.x + br.w, coverRight) - Math.max(br.x, coverLeft));
        const ratio = br.w > 0 ? overlap / br.w : 0;
        const submerged = isDesktop && ratio > 0.42;
        btn.style.color = submerged ? 'rgb(var(--c-paper))' : '';
      }

      rafId = window.requestAnimationFrame(step);
    };

    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    updateTargetFromScroll();
    rafId = window.requestAnimationFrame(step);

    return () => {
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', measureTargets);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  const jumpTo = (id) => {
    playNavTap();
    setMenuOpen(false);
    if (id === 'contact') {
      lockContactRef.current();
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-navbar"
    >
      {/* Hidden SVG metaball filter for viscous sticky slime pill */}
      <svg className="absolute h-0 w-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="nav-slime-goo" x="-25%" y="-100%" width="150%" height="300%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5.2" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <nav
        ref={navRef}
        className="relative mx-auto flex h-16 max-w-[1480px] items-center justify-between gap-2 px-4 sm:px-8 md:pr-14 lg:px-12 lg:pr-16 xl:px-16"
        aria-label="Journal chapters"
      >
        {/* Full-nav gooey slime layer travelling from brand name ("Saurabh Lokhande") through every chapter */}
        <div
          ref={slimeLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
          style={{
            filter: reduced ? 'none' : 'url(#nav-slime-goo)',
          }}
        >
          {[0, 1, 2, 3, 4].map((idx) => (
            <span
              key={idx}
              ref={(el) => {
                blobRefs.current[idx] = el;
              }}
              className="absolute left-0 top-1/2 rounded-full bg-ink will-change-transform origin-center"
              style={{ width: '180px', height: '46px' }}
            />
          ))}
          {/* Elastic slime tendril blobs that shoot out to Volume & Theme buttons on click */}
          {[0, 1, 2].map((idx) => (
            <span
              key={`tendril-${idx}`}
              ref={(el) => {
                tendrilRefs.current[idx] = el;
              }}
              className="absolute left-0 top-1/2 rounded-full bg-ink will-change-transform origin-center"
              style={{ width: '24px', height: '18px', opacity: 0 }}
            />
          ))}
        </div>

        <a
          ref={brandRef}
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            jumpTo('hero');
          }}
          className="relative z-10 group flex items-center gap-2.5 shrink-0 px-1 py-0.5"
          aria-label="Saurabh Lokhande home"
        >
          <span
            ref={brandBadgeRef}
            className="flex h-9 w-9 shrink-0 overflow-hidden rounded-xl border-2 border-ink bg-mustard/90 shadow-[2px_2px_0_rgb(var(--c-shadow))] transition duration-200 group-hover:-translate-y-0.5"
          >
            <img
              src="/images/saurabh.dev.jpeg"
              alt={personal.fullName}
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </span>
          <div className="flex flex-col leading-none">
            <span
              ref={brandNameRef}
              className="font-serif text-base sm:text-lg font-semibold tracking-tight text-ink transition-colors duration-200"
            >
              {personal.fullName}
            </span>
            <span
              ref={brandSubRef}
              className="hidden sm:block font-mono text-[9.5px] uppercase tracking-[0.2em] text-brown mt-0.5 transition-colors duration-200"
            >
              Engineering Portfolio
            </span>
          </div>
        </a>

        <ul className="relative z-10 hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.id}>
              <button
                ref={(el) => {
                  btnRefs.current[idx] = el;
                }}
                type="button"
                onMouseEnter={playHoverTick}
                onClick={() => jumpTo(item.id)}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-charcoal transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="relative z-10 flex items-center gap-2">
          <button
            ref={sfxBtnRef}
            type="button"
            onClick={toggleSfx}
            aria-label={sfxOn ? 'Mute sound effects' : 'Enable sound effects'}
            aria-pressed={sfxOn}
            title={sfxOn ? 'SFX On' : 'SFX Muted'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-ink-sm transition hover:-translate-y-0.5 hover:bg-linen"
          >
            {sfxOn ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4 text-muted" aria-hidden="true" />}
          </button>
          <span
            ref={themeBtnRef}
            onClickCapture={() => fireTendrilRef.current('theme')}
            className="inline-flex"
          >
            <VenomToggle />
          </span>
          <button
            ref={contactBtnRef}
            type="button"
            onClick={() => jumpTo('contact')}
            className="hidden sm:inline-flex items-center rounded-full border-2 border-ink bg-terracotta px-4 py-1.5 text-sm font-medium text-paper shadow-ink-sm transition hover:-translate-y-0.5 hover:shadow-ink"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border-2 border-ink bg-paper text-ink"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden glass-navbar border-t border-ink/10 px-5 py-4 shadow-paper">
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {MOBILE_CHAPTERS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => jumpTo(item.id)}
                    className={`w-full rounded-xl border-[1.75px] px-3 py-2 text-left text-sm font-medium transition ${
                      isActive
                        ? 'border-ink bg-mustard/60 text-ink'
                        : 'border-ink/20 bg-ivory text-charcoal hover:border-ink'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
