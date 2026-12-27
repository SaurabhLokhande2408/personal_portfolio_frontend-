/**
 * True continuous seamless CSS marquee ribbon.
 * Glides infinitely at 60fps and pauses cleanly on hover.
 */
export function ScrollRibbon({ items = [], reverse = false }) {
  const half = [...items, ...items];

  return (
    <div
      className="marquee-wrap w-full overflow-hidden border-y-[1.5px] border-ink/25 bg-mustard/25 py-3.5 select-none"
      aria-hidden="true"
    >
      <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'}>
        {[...half, ...half].map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="inline-flex items-center gap-8 pr-8 font-serif text-lg sm:text-xl italic font-medium text-ink"
          >
            <span>{label}</span>
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-terracotta border border-ink" />
          </span>
        ))}
      </div>
    </div>
  );
}
