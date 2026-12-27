/**
 * Interstellar Gargantua-inspired illustrated black hole plate.
 * Smooth CSS rotation of glowing amber accretion rings around an event horizon.
 */
export function GargantuaBlackHole() {
  return (
    <div className="relative overflow-hidden rounded-3xl border-2 border-ink bg-[#090807] p-6 sm:p-8 shadow-ink-lg text-[#F6F2EA]">
      <div className="relative mx-auto flex h-56 sm:h-64 w-full max-w-md items-center justify-center">
        {/* Soft ambient accretion glow */}
        <div
          className="pointer-events-none absolute h-48 w-72 rounded-full blur-3xl opacity-45"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(228,190,104,0.85), rgba(166,94,79,0.55) 45%, transparent 72%)',
          }}
          aria-hidden="true"
        />

        {/* Back gravitational lensing arc */}
        <div
          className="absolute h-44 w-44 rounded-full border-[5px] border-t-[#F5D68E]/85 border-r-[#A65E4F]/60 border-b-transparent border-l-[#F5D68E]/40 animate-spin-slow"
          aria-hidden="true"
        />

        {/* Wide tilted accretion disk */}
        <div
          className="absolute h-14 sm:h-16 w-52 sm:w-72 md:w-80 rounded-full border-[3px] border-[#E4BE68]/90 shadow-[0_0_28px_rgba(228,190,104,0.55)]"
          style={{
            transform: 'rotate(-8deg)',
            background:
              'linear-gradient(90deg, rgba(166,94,79,0.2), rgba(246,214,142,0.55), rgba(255,253,249,0.85), rgba(228,190,104,0.5), rgba(166,94,79,0.18))',
          }}
          aria-hidden="true"
        />

        {/* Event Horizon core */}
        <div
          className="relative z-10 h-24 w-24 sm:h-32 sm:w-32 rounded-full bg-black border-[2.5px] border-[#F5D68E]/75 shadow-[0_0_32px_rgba(245,214,142,0.45),inset_0_0_20px_#000]"
          aria-hidden="true"
        />

        {/* Front glowing photon ring slicing across horizon */}
        <div
          className="pointer-events-none absolute z-20 h-3 w-52 sm:w-72 md:w-80 rounded-full blur-[2px] opacity-95"
          style={{
            transform: 'rotate(-8deg)',
            background:
              'linear-gradient(90deg, transparent, rgba(228,190,104,0.85), rgba(255,253,249,0.98), rgba(228,190,104,0.85), transparent)',
          }}
          aria-hidden="true"
        />

        {/* Distant sketched stars */}
        {[
          'top-4 left-8',
          'top-10 right-12',
          'bottom-8 left-14',
          'bottom-5 right-8',
          'top-1/3 left-4',
        ].map((pos) => (
          <span
            key={pos}
            className={`absolute ${pos} h-1.5 w-1.5 rounded-full bg-[#F6F2EA]/80 animate-twinkle`}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4 font-mono text-[11px] text-[#DAD3C8]">
        <span>GARGANTUA · Event Horizon</span>
        <span className="font-hand text-xl text-[#E4BE68] leading-none">
          into the unknown
        </span>
      </div>
    </div>
  );
}
