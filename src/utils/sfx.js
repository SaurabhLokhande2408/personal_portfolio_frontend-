// Lightweight Web Audio API micro-SFX synthesizer — zero external audio files.
// Safely respects browser autoplay policies and a user-controlled mute toggle.

const STORAGE_KEY = 'portfolio-sfx-enabled';

let audioCtx = null;
let pendingBoot = false;
let unlockBound = false;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!isSfxEnabled()) return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSfxEnabled() {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function setSfxEnabled(enabled) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Boolean(enabled)));
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent('sfxchange', { detail: { enabled: Boolean(enabled) } }));
}

function bindFirstGestureUnlock() {
  if (unlockBound || typeof window === 'undefined') return;
  unlockBound = true;
  const unlock = () => {
    const ctx = getCtx();
    if (ctx && pendingBoot) {
      pendingBoot = false;
      playBootChime(true);
    }
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
  };
  window.addEventListener('pointerdown', unlock, { once: true, passive: true });
  window.addEventListener('keydown', unlock, { once: true, passive: true });
}

/** Crisp warm chime when the loading screen finishes compiling. */
export function playBootChime(fromGesture = false) {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === 'suspended' && !fromGesture) {
    pendingBoot = true;
    bindFirstGestureUnlock();
    return;
  }
  const now = ctx.currentTime;
  const notes = [392.0, 523.25, 659.25]; // G4 → C5 → E5 warm studio chord
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + i * 0.075);
    gain.gain.setValueAtTime(0.0001, now + i * 0.075);
    gain.gain.exponentialRampToValueAtTime(0.065, now + i * 0.075 + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.075 + 0.42);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.075);
    osc.stop(now + i * 0.075 + 0.45);
  });
}

/** Tiny tactile tick for key hover interactions. */
export function playHoverTick() {
  const ctx = getCtx();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(620, now);
  osc.frequency.exponentialRampToValueAtTime(410, now + 0.026);
  gain.gain.setValueAtTime(0.022, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.032);
}

/** Soft woody pop for buttons, Spider-Man mask & Arc Reactor clicks. */
export function playClickPop() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.055);
  gain.gain.setValueAtTime(0.07, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.065);
}

/** Crisp paper swoosh when turning pages inside the Projects notebook. */
export function playPageFlip() {
  const ctx = getCtx();
  if (!ctx) return;
  const duration = 0.16;
  const length = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1400, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(520, ctx.currentTime + duration);
  filter.Q.value = 1.6;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start();
}

/** Subtle mini Iron Man repulsor zip on pointer clicks. */
export function playRepulsorBlip() {
  const ctx = getCtx();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(1180, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.14);
  gain.gain.setValueAtTime(0.032, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.16);
}

/** Authentic soft mechanical keyboard click with subtle pitch variation. */
export function playTypeKey(key = '') {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const isHeavy = key === ' ' || key === 'Enter' || key === 'Backspace';

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = isHeavy ? 'triangle' : 'square';
  const base = isHeavy ? 170 : 420 + Math.random() * 140;
  osc.frequency.setValueAtTime(base, now);
  osc.frequency.exponentialRampToValueAtTime(isHeavy ? 85 : 140, now + 0.028);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = isHeavy ? 650 : 1200;

  gain.gain.setValueAtTime(isHeavy ? 0.055 : 0.032, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + (isHeavy ? 0.045 : 0.03));

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.05);
}

/** Crisp soft tap for navbar & footer navigation links. */
export function playNavTap() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(660, now + 0.05);
  gain.gain.setValueAtTime(0.045, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.09);
}

/** Subtle rising double-blip for external social/GitHub links. */
export function playLinkChime() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [587.33, 880].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + i * 0.05);
    gain.gain.setValueAtTime(0.0001, now + i * 0.05);
    gain.gain.exponentialRampToValueAtTime(0.045, now + i * 0.05 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.05);
    osc.stop(now + i * 0.05 + 0.16);
  });
}

/** Warm sparkle chord when Copy or Send Message succeeds. */
export function playSuccessChime() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + i * 0.055);
    gain.gain.setValueAtTime(0.0001, now + i * 0.055);
    gain.gain.exponentialRampToValueAtTime(0.055, now + i * 0.055 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.055);
    osc.stop(now + i * 0.055 + 0.3);
  });
}

/** Deep liquid symbiote whoosh for the Venom dark/light mode wave. */
export function playVenomMorph(toDark = true) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(toDark ? 120 : 180, now);
  osc.frequency.exponentialRampToValueAtTime(toDark ? 52 : 260, now + 0.55);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(toDark ? 420 : 680, now);
  filter.frequency.exponentialRampToValueAtTime(toDark ? 160 : 900, now + 0.55);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.055, now + 0.09);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.65);
}
