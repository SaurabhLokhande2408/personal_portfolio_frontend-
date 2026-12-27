export function FallbackVisual({ variant = 'hero' }) {
  const labelMap = {
    hero: 'KAIZEN // Core Ecosystem Visualization',
    about: 'SPPU · B.Tech CSE // Systems Lattice',
    universe: 'Interactive Tech Constellation (2D Mode)',
    contact: 'Open To Meaningful Engineering Conversations',
  };

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-line bg-obsidian/70">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(59,130,246,0.22), transparent 55%), radial-gradient(circle at 70% 65%, rgba(139,92,246,0.2), transparent 52%), radial-gradient(circle at 50% 50%, rgba(34,211,238,0.12), transparent 65%)',
        }}
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 360 360"
        className="relative h-64 w-64 sm:h-80 sm:w-80 opacity-85"
        aria-hidden="true"
      >
        <circle cx="180" cy="180" r="145" fill="none" stroke="rgba(148,163,184,0.18)" strokeDasharray="6 8" />
        <circle cx="180" cy="180" r="108" fill="none" stroke="rgba(59,130,246,0.35)" />
        <circle cx="180" cy="180" r="70" fill="none" stroke="rgba(139,92,246,0.45)" />
        <polygon
          points="180,126 226,153 226,207 180,234 134,207 134,153"
          fill="rgba(34,211,238,0.08)"
          stroke="rgba(34,211,238,0.7)"
          strokeWidth="1.5"
        />
        <circle cx="180" cy="35" r="5" fill="#22d3ee" />
        <circle cx="288" cy="180" r="5" fill="#8b5cf6" />
        <circle cx="180" cy="288" r="5" fill="#3b82f6" />
        <circle cx="72" cy="180" r="5" fill="#67e8f9" />
      </svg>
      <span className="absolute bottom-4 rounded-full border border-line bg-obsidian/90 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted">
        {labelMap[variant] || '2D Technical Fallback'}
      </span>
    </div>
  );
}
