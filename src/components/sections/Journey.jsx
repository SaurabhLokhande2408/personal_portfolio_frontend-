import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { ArrowDown, ArrowUp, Zap } from 'lucide-react';
import { journeyStages } from '../../data/journey';
import { SectionHeading } from '../common/SectionHeading';
import { JourneyDoodle } from '../illustrations/JourneyDoodle';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { playHoverTick, playClickPop } from '../../utils/sfx';

const LAYER_ROLES = ['INPUT', 'HIDDEN 1', 'HIDDEN 2', 'HIDDEN 3', 'HIDDEN 4', 'OUTPUT'];
const LAYER_PALETTE = [
  '#2E86AB', // Foundations — electric teal
  '#5A9367', // Web — emerald sage
  '#D98A2B', // Backend — amber plasma
  '#C84B31', // ML — hot terracotta
  '#7B5EA7', // AI Agents — neural violet
  '#E0A422', // Cloud & Leadership — solar gold
];

const WEIGHTS = ['0.94', '0.78', '0.63', '0.87', '0.52', '0.91', '0.69', '0.81'];

/** Evaluates a point (x, y) along a horizontal-tangent cubic Bézier curve. */
function evalCubic(x1, y1, x2, y2, t, out) {
  const midX = (x1 + x2) * 0.5;
  const u = 1 - t;
  const u2 = u * u;
  const t2 = t * t;
  const a = u2 * u;
  const b = 3 * u2 * t;
  const c = 3 * u * t2;
  const d = t2 * t;
  const x = a * x1 + b * midX + c * midX + d * x2;
  const y = a * y1 + b * y1 + c * y2 + d * y2;
  if (out) {
    out.x = x;
    out.y = y;
    return out;
  }
  return { x, y };
}

function buildNetworkGeometry(stages) {
  const width = 700;
  const height = 450;
  const padX = 64;
  const stepX = (width - padX * 2) / (stages.length - 1);

  const layers = stages.map((stage, lIdx) => {
    const x = padX + lIdx * stepX;
    const waveY = [0, -24, 22, -26, 20, 0][lIdx] ?? 0;
    const cy = height * 0.5 + waveY;

    const sats = stage.technologies.slice(0, 4);
    const satPositions = sats.map((label, sIdx) => {
      const yBase =
        lIdx % 2 === 0
          ? 66 + sIdx * ((height - 132) / Math.max(1, sats.length - 1))
          : 86 + sIdx * ((height - 172) / Math.max(1, sats.length - 1));
      const safeY = Math.abs(yBase - cy) < 46 ? (yBase < cy ? cy - 58 : cy + 58) : yBase;
      return {
        id: `${stage.id}-${label}`,
        label,
        x: x + (sIdx % 2 === 0 ? -8 : 8),
        y: safeY,
        layerIdx: lIdx,
        phase: (lIdx * 1.3 + sIdx * 0.9) % (Math.PI * 2),
      };
    });

    return {
      idx: lIdx,
      stage,
      x,
      y: cy,
      role: LAYER_ROLES[lIdx] || `LAYER ${lIdx + 1}`,
      color: LAYER_PALETTE[lIdx % LAYER_PALETTE.length],
      satellites: satPositions,
    };
  });

  const edges = [];
  let eCounter = 0;
  for (let i = 0; i < layers.length - 1; i += 1) {
    const a = layers[i];
    const b = layers[i + 1];
    const midX = (a.x + b.x) / 2;

    // Primary bold backbone axon
    edges.push({
      id: `backbone-${i}`,
      fromLayer: i,
      toLayer: i + 1,
      primary: true,
      x1: a.x,
      y1: a.y,
      x2: b.x,
      y2: b.y,
      d: `M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`,
      weight: WEIGHTS[i % WEIGHTS.length],
      speed: 2.2,
      labelPt: evalCubic(a.x, a.y, b.x, b.y, 0.5),
    });

    // Cross-layer dendritic mesh
    a.satellites.forEach((sa, si) => {
      const targetSat = b.satellites[si % b.satellites.length];
      edges.push({
        id: `syn-${i}-${si}-a`,
        fromLayer: i,
        toLayer: i + 1,
        primary: false,
        techFrom: sa.label,
        techTo: null,
        x1: sa.x,
        y1: sa.y,
        x2: b.x,
        y2: b.y,
        d: `M ${sa.x} ${sa.y} C ${midX} ${sa.y}, ${midX} ${b.y}, ${b.x} ${b.y}`,
        speed: 1.5 + (eCounter++ % 4) * 0.35,
      });

      if (targetSat) {
        edges.push({
          id: `syn-${i}-${si}-b`,
          fromLayer: i,
          toLayer: i + 1,
          primary: false,
          techFrom: null,
          techTo: targetSat.label,
          x1: a.x,
          y1: a.y,
          x2: targetSat.x,
          y2: targetSat.y,
          d: `M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${targetSat.y}, ${targetSat.x} ${targetSat.y}`,
          speed: 1.7 + (eCounter++ % 3) * 0.4,
        });
      }

      const cross = b.satellites[(si + 1) % b.satellites.length];
      if (cross) {
        edges.push({
          id: `syn-${i}-${si}-c`,
          fromLayer: i,
          toLayer: i + 1,
          primary: false,
          techFrom: sa.label,
          techTo: cross.label,
          x1: sa.x,
          y1: sa.y,
          x2: cross.x,
          y2: cross.y,
          d: `M ${sa.x} ${sa.y} C ${midX} ${sa.y}, ${midX} ${cross.y}, ${cross.x} ${cross.y}`,
          speed: 1.2 + (eCounter++ % 5) * 0.32,
        });
      }
    });
  }

  return { width, height, layers, edges };
}

/**
 * Live oscillating EEG / spike-train spark wave reacting to forward-pass progress.
 */
function SpikeTrainWave({ color, layerIdx, pulseKey, reduced }) {
  const path = useMemo(() => {
    const pts = [];
    const baseY = 18;
    for (let x = 0; x <= 220; x += 6) {
      const spike =
        x === 48 || x === 114 || x === 168
          ? -13 - (layerIdx % 3) * 2
          : x === 54 || x === 120 || x === 174
          ? 10
          : Math.sin(x * 0.14 + layerIdx * 1.4) * 3.5;
      pts.push(`${x === 0 ? 'M' : 'L'} ${x} ${(baseY + spike).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [layerIdx]);

  return (
    <svg viewBox="0 0 220 36" className="h-7 w-full" aria-hidden="true">
      <line x1="0" y1="18" x2="220" y2="18" stroke="rgb(var(--c-ink))" strokeOpacity="0.12" strokeDasharray="3 4" />
      <motion.path
        key={pulseKey}
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduced ? false : { pathLength: 0.15, opacity: 0.7 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * GPU-friendly action-potential shockwave rings + radial spark rays using only
 * transform & opacity (no SVG attribute reflows / blur filters).
 */
function FiringBurst({ x, y, color, triggerKey }) {
  return (
    <g key={triggerKey} transform={`translate(${x}, ${y})`} className="pointer-events-none">
      {/* Inner plasma shockwave */}
      <motion.circle
        cx={0}
        cy={0}
        r={24}
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        style={{ transformOrigin: '0px 0px' }}
        initial={{ scale: 0.75, opacity: 0.95 }}
        animate={{ scale: 3.1, opacity: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* Secondary delayed echo ring */}
      <motion.circle
        cx={0}
        cy={0}
        r={24}
        fill="none"
        stroke="#FFFDF9"
        strokeWidth="1.8"
        style={{ transformOrigin: '0px 0px' }}
        initial={{ scale: 0.65, opacity: 0.85 }}
        animate={{ scale: 2.35, opacity: 0 }}
        transition={{ duration: 0.52, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* 10 radial synaptic spark rays */}
      {Array.from({ length: 10 }).map((_, i) => {
        const ang = (i * 36);
        return (
          <g key={i} transform={`rotate(${ang})`}>
            <motion.line
              x1={24}
              y1={0}
              x2={38}
              y2={0}
              stroke={color}
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ x: 0, opacity: 0.95 }}
              animate={{ x: 26, opacity: 0 }}
              transition={{ duration: 0.54, delay: i * 0.012, ease: 'easeOut' }}
            />
          </g>
        );
      })}
    </g>
  );
}

export function Journey() {
  const reduced = useReducedMotion();
  const trackRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredTech, setHoveredTech] = useState(null);
  const [burstKey, setBurstKey] = useState(1);

  // Refs for zero-re-render 60fps SVG animation loop
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const activeIdxRef = useRef(0);
  const hoveredTechRef = useRef(null);
  const inViewRef = useRef(true);

  const secondaryPathRefs = useRef([]);
  const secondarySparkRefs = useRef([]);
  const primaryPathRefs = useRef([]);
  const primaryGlowPathRefs = useRef([]);
  const primarySurgeRefs = useRef([]);
  const primaryBackRefs = useRef([]);
  const primaryCometRefs = useRef([]); // arrays of [tail2, tail1, head, halo]
  const primaryWeightRefs = useRef([]);
  const satGroupRefs = useRef([]);
  const somaGroupRefs = useRef([]);
  const somaAuraRefs = useRef([]);
  const electron1Refs = useRef([]);
  const electron2Refs = useRef([]);
  const headerTelemetryRef = useRef(null);
  const footerTelemetryRef = useRef(null);

  const network = useMemo(() => buildNetworkGeometry(journeyStages), []);
  const secondaryEdges = useMemo(() => network.edges.filter((e) => !e.primary), [network]);
  const primaryEdges = useMemo(() => network.edges.filter((e) => e.primary), [network]);
  const allSatellites = useMemo(
    () => network.layers.flatMap((layer) => layer.satellites.map((sat) => ({ ...sat, color: layer.color }))),
    [network]
  );

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  useEffect(() => {
    hoveredTechRef.current = hoveredTech;
  }, [hoveredTech]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      const clamped = Math.max(0, Math.min(1, v));
      const cont = clamped * (journeyStages.length - 1);
      targetProgressRef.current = cont;
      const snapped = Math.min(journeyStages.length - 1, Math.round(cont));
      if (snapped !== activeIdxRef.current) {
        activeIdxRef.current = snapped;
        setActiveIdx(snapped);
        setBurstKey((k) => k + 1);
      }
    });
    return () => unsub();
  }, [scrollYProgress]);

  // Pause rAF loop automatically when #journey is scrolled out of view
  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries.some((entry) => entry.isIntersecting);
      },
      { rootMargin: '250px 0px 250px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // True 60fps DOM-direct animation loop — ZERO React re-renders per frame!
  useEffect(() => {
    let rafId;
    let last = performance.now();
    let elapsed = 0;
    let textTimer = 0;
    const pt = { x: 0, y: 0 };

    const updateFrame = (now) => {
      const rawDt = (now - last) / 1000;
      last = now;
      const dt = Math.min(0.05, Math.max(0, rawDt));

      // Smoothly damp scroll progress so edges & comet glide instead of snapping
      const lerpAlpha = reduced ? 1 : Math.min(1, dt * 12);
      const target = targetProgressRef.current;
      smoothProgressRef.current += (target - smoothProgressRef.current) * lerpAlpha;
      const lp = smoothProgressRef.current;
      const currActiveIdx = activeIdxRef.current;
      const hTech = hoveredTechRef.current;

      if (!reduced && inViewRef.current) {
        elapsed += dt;
      }

      if (inViewRef.current || Math.abs(target - lp) > 0.002) {
        // 1. Secondary dendritic edges & sparks
        for (let ei = 0; ei < secondaryEdges.length; ei += 1) {
          const edge = secondaryEdges[ei];
          const segProgress = Math.max(0, Math.min(1, lp - edge.fromLayer));
          const lit = segProgress > 0.05;
          const techHot = hTech && (edge.techFrom === hTech || edge.techTo === hTech);
          const dimmed = hTech && !techHot;

          const pEl = secondaryPathRefs.current[ei];
          if (pEl) {
            const color = network.layers[edge.toLayer].color;
            pEl.setAttribute('stroke', techHot || lit ? color : 'rgb(var(--c-ink))');
            pEl.setAttribute(
              'stroke-opacity',
              techHot ? '0.95' : dimmed ? '0.04' : lit ? (0.26 + segProgress * 0.3).toFixed(2) : '0.09'
            );
            pEl.setAttribute('stroke-width', techHot ? '2.6' : lit ? '1.35' : '0.85');
          }

          const sEl = secondarySparkRefs.current[ei];
          if (sEl) {
            const showSpark = !reduced && (techHot || (lit && ei % 3 === 0));
            if (showSpark) {
              const sparkT = (elapsed * edge.speed * 0.42 + ei * 0.23) % 1;
              evalCubic(edge.x1, edge.y1, edge.x2, edge.y2, sparkT, pt);
              sEl.setAttribute('cx', pt.x.toFixed(1));
              sEl.setAttribute('cy', pt.y.toFixed(1));
              sEl.setAttribute('r', techHot ? '4.4' : '2.8');
              sEl.setAttribute('opacity', '0.92');
            } else {
              sEl.setAttribute('opacity', '0');
            }
          }
        }

        // 2. Primary backbone axons, glow halos, surges, backprop echo, comet trail, weight chips
        for (let i = 0; i < primaryEdges.length; i += 1) {
          const edge = primaryEdges[i];
          const segProgress = Math.max(0, Math.min(1, lp - edge.fromLayer));
          const isFlowing = segProgress > 0.02 && segProgress < 0.99;
          const energized = segProgress >= 0.95;

          const dashOffset = (1 - segProgress).toFixed(4);
          const pathEl = primaryPathRefs.current[i];
          if (pathEl) {
            pathEl.setAttribute('stroke-dashoffset', dashOffset);
          }
          const glowEl = primaryGlowPathRefs.current[i];
          if (glowEl) {
            glowEl.setAttribute('stroke-dashoffset', dashOffset);
            glowEl.setAttribute('stroke-opacity', segProgress > 0.02 ? '0.24' : '0');
          }

          // Ambient forward plasma pulse on energized axons
          const surgeGroup = primarySurgeRefs.current[i];
          if (surgeGroup) {
            if (energized && !reduced) {
              const surgeT = (elapsed * 0.85 + i * 0.37) % 1;
              evalCubic(edge.x1, edge.y1, edge.x2, edge.y2, surgeT, pt);
              surgeGroup.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
              surgeGroup.setAttribute('opacity', '1');
            } else {
              surgeGroup.setAttribute('opacity', '0');
            }
          }

          // Golden reverse backprop echo on output layer
          const backGroup = primaryBackRefs.current[i];
          if (backGroup) {
            if (currActiveIdx === journeyStages.length - 1 && !reduced) {
              const backT = 1 - ((elapsed * 0.68 + i * 0.29) % 1);
              evalCubic(edge.x1, edge.y1, edge.x2, edge.y2, backT, pt);
              backGroup.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
              backGroup.setAttribute('opacity', '1');
            } else {
              backGroup.setAttribute('opacity', '0');
            }
          }

          // Scroll-driven comet burst head + ghost tails
          const cometSet = primaryCometRefs.current[i];
          if (cometSet) {
            const visible = isFlowing && !reduced;
            const lags = [0.14, 0.07, 0];
            for (let c = 0; c < lags.length; c += 1) {
              const el = cometSet[c];
              if (!el) continue;
              if (visible) {
                evalCubic(edge.x1, edge.y1, edge.x2, edge.y2, Math.max(0, segProgress - lags[c]), pt);
                el.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
                el.setAttribute('opacity', '1');
              } else {
                el.setAttribute('opacity', '0');
              }
            }
          }

          // Weight chip visibility
          const wEl = primaryWeightRefs.current[i];
          if (wEl) {
            wEl.setAttribute('opacity', energized || isFlowing ? '1' : '0');
          }
        }

        // 3. Smooth floating satellite neurons (GPU transform only)
        for (let s = 0; s < allSatellites.length; s += 1) {
          const sat = allSatellites[s];
          const gEl = satGroupRefs.current[s];
          if (!gEl) continue;
          const isActive = sat.layerIdx === currActiveIdx;
          const bobY = reduced ? 0 : Math.sin(elapsed * 2.0 + sat.phase) * (isActive ? 4.0 : 2.1);
          gEl.setAttribute('transform', `translate(0, ${bobY.toFixed(2)})`);
        }

        // 4. Primary soma breathing scale & orbiting electrons
        const orbAng = elapsed * 1.8;
        for (let l = 0; l < network.layers.length; l += 1) {
          const layer = network.layers[l];
          const isActive = l === currActiveIdx;
          const breath = reduced ? 1 : 1 + Math.sin(elapsed * 3.0 + l) * (isActive ? 0.065 : 0.018);

          const sGroup = somaGroupRefs.current[l];
          if (sGroup) {
            sGroup.setAttribute(
              'transform',
              `translate(${layer.x}, ${layer.y}) scale(${breath.toFixed(3)})`
            );
          }

          const auraEl = somaAuraRefs.current[l];
          if (auraEl) {
            auraEl.setAttribute(
              'transform',
              `translate(${layer.x}, ${layer.y}) scale(${breath.toFixed(3)})`
            );
          }

          const e1 = electron1Refs.current[l];
          if (e1 && isActive && !reduced) {
            const x1 = layer.x + Math.cos(orbAng) * 35;
            const y1 = layer.y + Math.sin(orbAng) * 35;
            e1.setAttribute('transform', `translate(${x1.toFixed(1)}, ${y1.toFixed(1)})`);
          }
          const e2 = electron2Refs.current[l];
          if (e2 && isActive && !reduced) {
            const x2 = layer.x + Math.cos(-orbAng * 1.35 + Math.PI) * 42;
            const y2 = layer.y + Math.sin(-orbAng * 1.35 + Math.PI) * 42;
            e2.setAttribute('transform', `translate(${x2.toFixed(1)}, ${y2.toFixed(1)})`);
          }
        }

        // 5. Gently update telemetry text nodes (~6Hz) with zero React re-renders
        textTimer += dt;
        if (textTimer >= 0.16) {
          textTimer = 0;
          const pct = Math.round((lp / (journeyStages.length - 1)) * 100);
          const activationVal = (
            0.72 +
            Math.sin(elapsed * 2.4 + currActiveIdx) * 0.06 +
            (currActiveIdx / 5) * 0.21
          ).toFixed(2);
          const epochLabel = String(currActiveIdx + 1).padStart(2, '0');
          if (headerTelemetryRef.current) {
            headerTelemetryRef.current.textContent = `Forward Pass: ${pct}% · σ=${activationVal}`;
          }
          if (footerTelemetryRef.current) {
            footerTelemetryRef.current.textContent = `σ(Wx+b)=${activationVal} · EPOCH ${epochLabel} · ${pct}%`;
          }
        }
      }

      rafId = window.requestAnimationFrame(updateFrame);
    };

    rafId = window.requestAnimationFrame(updateFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [network, secondaryEdges, primaryEdges, allSatellites, reduced]);

  const jumpToLayer = (idx) => {
    playClickPop();
    const clamped = Math.max(0, Math.min(journeyStages.length - 1, idx));
    activeIdxRef.current = clamped;
    setActiveIdx(clamped);
    setBurstKey((k) => k + 1);
    setHoveredTech(null);

    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
    const ratio = clamped / (journeyStages.length - 1);
    window.scrollTo({ top: trackTop + ratio * maxTravel, behavior: 'smooth' });
  };

  const activeLayer = network.layers[activeIdx];
  const activeStage = activeLayer.stage;
  const epochLabel = String(activeIdx + 1).padStart(2, '0');
  const initialPct = Math.round((activeIdx / (journeyStages.length - 1)) * 100);
  const initialSigma = (0.72 + (activeIdx / 5) * 0.21).toFixed(2);

  return (
    <section id="journey" className="relative">
      {/* === DESKTOP: Sticky Scroll-Driven Neural Synaptic Storm === */}
      <div
        ref={trackRef}
        className="hidden lg:block relative"
        style={{ height: '350vh' }}
      >
        <div className="sticky top-16 flex min-h-[calc(100vh-4rem)] items-center">
          <div className="mx-auto w-full max-w-[1480px] px-8 md:pr-14 lg:px-12 lg:pr-16 xl:px-16 py-6">
            <div className="flex items-end justify-between gap-6 mb-4">
              <SectionHeading
                index="02"
                eyebrow="My Journey · Neural Network"
                title="Six layers, one forward pass."
                note="scroll to fire the synaptic storm →"
                underlineColor={activeLayer.color}
              />

              {/* Live forward-pass telemetry badge */}
              <div
                className="mb-10 shrink-0 rounded-2xl border-2 border-ink bg-paper px-4 py-2.5 shadow-ink-sm flex items-center gap-3 transition-colors duration-300"
                style={{ boxShadow: `4px 4px 0 rgb(var(--c-shadow)), 0 0 22px -6px ${activeLayer.color}` }}
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl border-[1.75px] border-ink text-[#FFFDF9]"
                  style={{ backgroundColor: activeLayer.color }}
                >
                  <Zap className={`h-4 w-4 ${!reduced ? 'animate-pulse' : ''}`} aria-hidden="true" />
                </span>
                <div className="font-mono leading-tight">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brown">
                    {activeLayer.role} · L{epochLabel}/06
                  </p>
                  <p ref={headerTelemetryRef} className="text-xs font-bold text-ink tabular-nums">
                    Forward Pass: {initialPct}% · σ={initialSigma}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-7 items-center">
              {/* LEFT: Silky 60fps 6-Layer Neural Network Graph (no heavy SVG blur filters!) */}
              <div className="col-span-7">
                <div
                  className="paper-card bg-paper p-5 sm:p-6 relative transition-shadow duration-300"
                  style={{
                    boxShadow: `5px 5px 0 rgb(var(--c-shadow)), 0 0 38px -18px ${activeLayer.color}`,
                  }}
                >
                  <div className="tape-strip -top-3 left-10" aria-hidden="true" />

                  <svg
                    viewBox={`0 0 ${network.width} ${network.height}`}
                    className="w-full h-auto overflow-visible"
                    role="img"
                    aria-label="Interactive 6-layer neural network representing Saurabh's engineering journey"
                  >
                    {/* Pulsing energy column halo behind the currently firing layer */}
                    {!reduced && (
                      <motion.rect
                        key={`halo-${activeIdx}`}
                        x={activeLayer.x - 36}
                        y={28}
                        width={72}
                        height={network.height - 62}
                        rx={36}
                        fill={activeLayer.color}
                        initial={{ opacity: 0.2 }}
                        animate={{ opacity: [0.07, 0.16, 0.07] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}

                    {/* Vertical layer guide hairlines */}
                    {network.layers.map((layer) => (
                      <line
                        key={`guide-${layer.stage.id}`}
                        x1={layer.x}
                        y1={32}
                        x2={layer.x}
                        y2={network.height - 40}
                        stroke={layer.idx === activeIdx ? layer.color : 'rgb(var(--c-ink))'}
                        strokeOpacity={layer.idx === activeIdx ? 0.35 : 0.07}
                        strokeDasharray="4 6"
                      />
                    ))}

                    {/* === SECONDARY DENDRITIC MESH + CONTINUOUS TRAVELING IMPULSE SPARKS === */}
                    {secondaryEdges.map((edge, ei) => {
                      const color = network.layers[edge.toLayer].color;
                      return (
                        <g key={edge.id}>
                          <path
                            ref={(el) => {
                              secondaryPathRefs.current[ei] = el;
                            }}
                            d={edge.d}
                            fill="none"
                            stroke="rgb(var(--c-ink))"
                            strokeOpacity="0.09"
                            strokeWidth="0.85"
                          />
                          <circle
                            ref={(el) => {
                              secondarySparkRefs.current[ei] = el;
                            }}
                            cx={edge.x1}
                            cy={edge.y1}
                            r="2.8"
                            fill={color}
                            stroke="#FFFDF9"
                            strokeWidth="0.8"
                            opacity="0"
                          />
                        </g>
                      );
                    })}

                    {/* === PRIMARY BACKBONE AXONS + VECTOR GLOW + COMET TRAIL + SYNAPTIC WEIGHTS === */}
                    {primaryEdges.map((edge, i) => {
                      const color = network.layers[edge.toLayer].color;
                      const labelPt = edge.labelPt;
                      return (
                        <g key={edge.id}>
                          <path
                            d={edge.d}
                            fill="none"
                            stroke="rgb(var(--c-ink))"
                            strokeOpacity="0.16"
                            strokeWidth="4.2"
                            strokeLinecap="round"
                          />
                          {/* Soft vector halo under axon (zero GPU blur cost) */}
                          <path
                            ref={(el) => {
                              primaryGlowPathRefs.current[i] = el;
                            }}
                            d={edge.d}
                            fill="none"
                            stroke={color}
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeOpacity="0"
                            pathLength="1"
                            strokeDasharray="1"
                            strokeDashoffset="1"
                          />
                          <path
                            ref={(el) => {
                              primaryPathRefs.current[i] = el;
                            }}
                            d={edge.d}
                            fill="none"
                            stroke={color}
                            strokeWidth="4.4"
                            strokeLinecap="round"
                            pathLength="1"
                            strokeDasharray="1"
                            strokeDashoffset="1"
                          />

                          {/* Ambient forward plasma pulse on already-lit axons */}
                          <g
                            ref={(el) => {
                              primarySurgeRefs.current[i] = el;
                            }}
                            opacity="0"
                          >
                            <circle r="9.5" fill={color} opacity="0.28" />
                            <circle r="5" fill="#FFFDF9" stroke={color} strokeWidth="2.4" />
                          </g>

                          {/* Reverse golden backpropagation echo once Output Layer (06) fires! */}
                          <g
                            ref={(el) => {
                              primaryBackRefs.current[i] = el;
                            }}
                            opacity="0"
                          >
                            <circle r="7.5" fill="#E4BE68" opacity="0.32" />
                            <circle r="3.8" fill="#E4BE68" stroke="#1A1815" strokeWidth="1" />
                          </g>

                          {/* Scroll-driven comet burst head + ghost tails */}
                          <g
                            ref={(el) => {
                              if (!primaryCometRefs.current[i]) primaryCometRefs.current[i] = [];
                              primaryCometRefs.current[i][0] = el;
                            }}
                            opacity="0"
                          >
                            <circle r="4.5" fill={color} opacity="0.35" />
                          </g>
                          <g
                            ref={(el) => {
                              if (!primaryCometRefs.current[i]) primaryCometRefs.current[i] = [];
                              primaryCometRefs.current[i][1] = el;
                            }}
                            opacity="0"
                          >
                            <circle r="6.2" fill={color} opacity="0.62" />
                          </g>
                          <g
                            ref={(el) => {
                              if (!primaryCometRefs.current[i]) primaryCometRefs.current[i] = [];
                              primaryCometRefs.current[i][2] = el;
                            }}
                            opacity="0"
                          >
                            <circle r="14" fill={color} opacity="0.24" />
                            <circle r="8.2" fill="#FFFDF9" stroke={color} strokeWidth="3" />
                          </g>

                          {/* Synaptic weight chip */}
                          <g
                            ref={(el) => {
                              primaryWeightRefs.current[i] = el;
                            }}
                            transform={`translate(${labelPt.x}, ${labelPt.y - 16})`}
                            opacity="0"
                            style={{ transition: 'opacity 180ms ease' }}
                          >
                            <rect
                              x="-19"
                              y="-8"
                              width="38"
                              height="15"
                              rx="7"
                              fill="rgb(var(--c-paper))"
                              stroke={color}
                              strokeWidth="1.2"
                            />
                            <text
                              textAnchor="middle"
                              y="3"
                              className="font-mono text-[8px] font-bold"
                              fill="rgb(var(--c-ink))"
                            >
                              w={edge.weight}
                            </text>
                          </g>
                        </g>
                      );
                    })}

                    {/* Explosive action-potential burst at the firing neuron! */}
                    {!reduced && (
                      <FiringBurst
                        x={activeLayer.x}
                        y={activeLayer.y}
                        color={activeLayer.color}
                        triggerKey={burstKey}
                      />
                    )}

                    {/* === SATELLITE TECHNOLOGY NEURONS (with smooth GPU floating motion) === */}
                    {allSatellites.map((sat, sIdx) => {
                      const isActive = sat.layerIdx === activeIdx;
                      const isPast = sat.layerIdx < activeIdx;
                      const isHovered = hoveredTech === sat.label;

                      return (
                        <g
                          key={sat.id}
                          ref={(el) => {
                            satGroupRefs.current[sIdx] = el;
                          }}
                          onMouseEnter={() => {
                            setHoveredTech(sat.label);
                            playHoverTick();
                          }}
                          onMouseLeave={() => setHoveredTech(null)}
                          onClick={() => jumpToLayer(sat.layerIdx)}
                          className="cursor-pointer"
                        >
                          {(isActive || isHovered) && (
                            <circle
                              cx={sat.x}
                              cy={sat.y}
                              r={isHovered ? 17 : 13.5}
                              fill={sat.color}
                              opacity={isHovered ? 0.34 : 0.2}
                            />
                          )}
                          <circle
                            cx={sat.x}
                            cy={sat.y}
                            r={isHovered ? 11.5 : isActive ? 9.5 : 7.5}
                            fill={isActive || isPast || isHovered ? sat.color : 'rgb(var(--c-ivory))'}
                            fillOpacity={isActive || isHovered ? 1 : isPast ? 0.65 : 1}
                            stroke="rgb(var(--c-ink))"
                            strokeWidth={isActive || isHovered ? 2.2 : 1.4}
                          />
                          {(isActive || isHovered) && (
                            <g transform={`translate(${sat.x}, ${sat.y - 19})`}>
                              <rect
                                x={-(sat.label.length * 3.4 + 8)}
                                y="-9"
                                width={sat.label.length * 6.8 + 16}
                                height="16"
                                rx="8"
                                fill="rgb(var(--c-paper))"
                                stroke="rgb(var(--c-ink))"
                                strokeWidth="1.2"
                              />
                              <text
                                textAnchor="middle"
                                y="2.5"
                                className="font-mono text-[8.8px] font-bold"
                                fill="rgb(var(--c-ink))"
                              >
                                {sat.label}
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })}

                    {/* === PRIMARY SOMA / LAYER NODES (dual counter-rotating orbital rings + breathing heart!) === */}
                    {network.layers.map((layer) => {
                      const isActive = layer.idx === activeIdx;
                      const isPast = layer.idx < activeIdx;
                      const lit = isActive || isPast;

                      return (
                        <g
                          key={layer.stage.id}
                          onClick={() => jumpToLayer(layer.idx)}
                          onMouseEnter={playHoverTick}
                          className="cursor-pointer"
                          role="button"
                          tabIndex={0}
                          aria-label={`Jump to Layer ${layer.idx + 1}: ${layer.stage.title}`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              jumpToLayer(layer.idx);
                            }
                          }}
                        >
                          {/* Active dual counter-rotating orbits + electron dots */}
                          {isActive && (
                            <>
                              <circle
                                cx={layer.x}
                                cy={layer.y}
                                r="35"
                                fill="none"
                                stroke={layer.color}
                                strokeWidth="2.4"
                                strokeDasharray="8 6"
                                opacity="0.9"
                                className={!reduced ? 'animate-spin-slow' : ''}
                              />
                              <circle
                                cx={layer.x}
                                cy={layer.y}
                                r="42"
                                fill="none"
                                stroke={layer.color}
                                strokeWidth="1.2"
                                strokeDasharray="2 7"
                                opacity="0.55"
                              />
                              {!reduced && (
                                <>
                                  <g
                                    ref={(el) => {
                                      electron1Refs.current[layer.idx] = el;
                                    }}
                                    transform={`translate(${layer.x + 35}, ${layer.y})`}
                                  >
                                    <circle r="7.5" fill={layer.color} opacity="0.28" />
                                    <circle r="4" fill="#FFFDF9" stroke={layer.color} strokeWidth="2" />
                                  </g>
                                  <g
                                    ref={(el) => {
                                      electron2Refs.current[layer.idx] = el;
                                    }}
                                    transform={`translate(${layer.x - 42}, ${layer.y})`}
                                  >
                                    <circle r="6" fill={layer.color} opacity="0.25" />
                                    <circle r="3" fill={layer.color} />
                                  </g>
                                </>
                              )}
                            </>
                          )}

                          {/* Outer pulsing vector aura (zero blur cost) */}
                          <g
                            ref={(el) => {
                              somaAuraRefs.current[layer.idx] = el;
                            }}
                            transform={`translate(${layer.x}, ${layer.y}) scale(1)`}
                          >
                            {lit && (
                              <>
                                {isActive && (
                                  <circle r="36" fill={layer.color} opacity="0.14" />
                                )}
                                <circle
                                  r={isActive ? 30 : 23}
                                  fill={layer.color}
                                  opacity={isActive ? 0.26 : 0.12}
                                />
                              </>
                            )}
                          </g>

                          {/* Main Soma sphere */}
                          <g
                            ref={(el) => {
                              somaGroupRefs.current[layer.idx] = el;
                            }}
                            transform={`translate(${layer.x}, ${layer.y}) scale(1)`}
                          >
                            <circle
                              r={isActive ? 25 : 19}
                              fill={lit ? layer.color : 'rgb(var(--c-linen))'}
                              stroke="rgb(var(--c-ink))"
                              strokeWidth={isActive ? 3.2 : 2.2}
                            />

                            {/* Inner highlight reflection arc */}
                            {lit && (
                              <path
                                d="M -10 -10 A 14 14 0 0 1 8 -12"
                                fill="none"
                                stroke="#FFFDF9"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                opacity="0.55"
                              />
                            )}

                            <text
                              y="5"
                              textAnchor="middle"
                              className="font-mono text-[13px] font-bold"
                              fill={lit ? '#FFFDF9' : 'rgb(var(--c-ink))'}
                            >
                              0{layer.idx + 1}
                            </text>
                          </g>

                          {/* Layer role caption */}
                          <text
                            x={layer.x}
                            y={network.height - 14}
                            textAnchor="middle"
                            className="font-mono text-[9.5px] font-bold"
                            fill={isActive ? layer.color : 'rgb(var(--c-muted))'}
                          >
                            {layer.role}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Live neural tensor telemetry strip */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-ink/20 pt-3 font-mono text-[10px] text-muted">
                    <span>
                      {hoveredTech
                        ? `Synapse focus: ${hoveredTech}`
                        : activeIdx === journeyStages.length - 1
                        ? 'OUTPUT FIRED · golden backprop echo active!'
                        : 'Click any neuron to trigger a shockwave jump'}
                    </span>
                    <span
                      ref={footerTelemetryRef}
                      className="tabular-nums font-semibold"
                      style={{ color: activeLayer.color }}
                    >
                      σ(Wx+b)={initialSigma} · EPOCH {epochLabel} · {initialPct}%
                    </span>
                  </div>
                </div>
              </div>

              {/* RIGHT: Live Firing Layer Readout Card with Spike-Train Wave */}
              <div className="col-span-5">
                <div
                  className="paper-card bg-paper p-6 xl:p-7 relative transition-shadow duration-300"
                  style={{
                    boxShadow: `5px 5px 0 rgb(var(--c-shadow)), 0 0 32px -14px ${activeLayer.color}`,
                  }}
                >
                  {/* Animated glowing top bar matching active neuron */}
                  <div
                    className="h-1.5 -mx-6 xl:-mx-7 -mt-6 xl:-mt-7 mb-5 rounded-t-[18px] transition-all duration-300"
                    style={{
                      background: `linear-gradient(90deg, ${activeLayer.color}, #E4BE68)`,
                    }}
                  />

                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <JourneyDoodle id={activeStage.id} />
                      <div>
                        <p
                          className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
                          style={{ color: activeLayer.color }}
                        >
                          {activeLayer.role} · {activeStage.phase}
                        </p>
                        <p className="font-hand text-xl text-brown leading-tight">
                          {activeStage.tag}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => jumpToLayer(activeIdx - 1)}
                        disabled={activeIdx === 0}
                        aria-label="Previous neural layer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border-[1.75px] border-ink bg-ivory text-ink transition hover:bg-mustard/50 disabled:opacity-35"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => jumpToLayer(activeIdx + 1)}
                        disabled={activeIdx === journeyStages.length - 1}
                        aria-label="Next neural layer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border-[1.75px] border-ink bg-ivory text-ink transition hover:bg-mustard/50 disabled:opacity-35"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Live ECG Spike-Train Activation Graph */}
                  <div className="mb-3 rounded-xl border border-ink/15 bg-ivory/80 px-2.5 py-1">
                    <SpikeTrainWave
                      color={activeLayer.color}
                      layerIdx={activeIdx}
                      pulseKey={burstKey}
                      reduced={reduced}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStage.id}
                      initial={reduced ? false : { y: 12 }}
                      animate={{ y: 0 }}
                      exit={reduced ? undefined : { y: -8 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h3 className="font-serif text-3xl font-semibold text-ink leading-tight">
                        {activeStage.title}
                      </h3>

                      <p className="mt-2.5 text-sm text-charcoal leading-relaxed">
                        {activeStage.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-dashed border-ink/20 pt-4 text-xs text-charcoal leading-relaxed">
                        {activeStage.details.map((line, idx) => (
                          <motion.li
                            key={line}
                            initial={reduced ? false : { x: 10 }}
                            animate={{ x: 0 }}
                            transition={{ duration: 0.26, delay: idx * 0.05 }}
                            className="flex items-start gap-2.5"
                          >
                            <span
                              className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-ink/40"
                              style={{ backgroundColor: activeLayer.color }}
                            />
                            <span>{line}</span>
                          </motion.li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {activeStage.technologies.map((tech) => {
                          const hot = hoveredTech === tech;
                          return (
                            <span
                              key={tech}
                              onMouseEnter={() => {
                                setHoveredTech(tech);
                                playHoverTick();
                              }}
                              onMouseLeave={() => setHoveredTech(null)}
                              className="cursor-pointer rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium transition hover:-translate-y-0.5"
                              style={{
                                borderColor: hot ? activeLayer.color : 'rgba(var(--c-ink), 0.3)',
                                backgroundColor: hot ? activeLayer.color : 'rgb(var(--c-linen))',
                                color: hot ? '#FFFDF9' : 'rgb(var(--c-ink))',
                              }}
                            >
                              {tech}
                            </span>
                          );
                        })}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Layer quick-jump dots */}
                  <div className="mt-5 flex items-center gap-2 border-t border-dashed border-ink/20 pt-3.5">
                    {network.layers.map((layer) => {
                      const active = layer.idx === activeIdx;
                      const past = layer.idx < activeIdx;
                      return (
                        <button
                          key={layer.stage.id}
                          type="button"
                          onClick={() => jumpToLayer(layer.idx)}
                          aria-label={`Layer ${layer.idx + 1}: ${layer.stage.title}`}
                          className={`h-2.5 rounded-full border border-ink transition-all ${
                            active ? 'w-8' : 'w-2.5 hover:scale-125'
                          }`}
                          style={{
                            backgroundColor:
                              active || past ? layer.color : 'rgb(var(--c-ivory))',
                          }}
                        />
                      );
                    })}
                    <span className="ml-auto font-mono text-[10px] text-muted">
                      {activeIdx + 1} / {journeyStages.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === MOBILE / TABLET: Animated Vertical Neural Axon Spine === */}
      <div className="lg:hidden chapter-shell">
        <SectionHeading
          index="02"
          eyebrow="My Journey · Neural Network"
          title="Six layers, one forward pass."
          note="each node fires the next."
          underlineColor="#89947D"
        />

        <div className="relative pl-10 space-y-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[17px] top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b from-[#2E86AB] via-[#C84B31] to-[#E0A422] opacity-75"
          />

          {network.layers.map((layer) => (
            <div key={layer.stage.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-10 top-5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink font-mono text-xs font-bold text-[#FFFDF9] shadow-ink-sm ${!reduced ? 'animate-pulse' : ''}`}
                style={{
                  backgroundColor: layer.color,
                  boxShadow: `0 0 14px -2px ${layer.color}`,
                }}
              >
                0{layer.idx + 1}
              </span>

              <div className="paper-card bg-paper p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                      style={{ color: layer.color }}
                    >
                      {layer.role} · {layer.stage.phase}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-ink leading-tight">
                      {layer.stage.title}
                    </h3>
                    <p className="font-hand text-xl text-brown">{layer.stage.tag}</p>
                  </div>
                  <JourneyDoodle id={layer.stage.id} />
                </div>

                <p className="mt-3 text-sm text-charcoal leading-relaxed">
                  {layer.stage.summary}
                </p>

                <ul className="mt-3 space-y-1.5 border-t border-dashed border-ink/20 pt-3 text-xs text-charcoal">
                  {layer.stage.details.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: layer.color }}
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {layer.stage.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-ink/25 bg-linen px-2.5 py-0.5 font-mono text-[10px] text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
