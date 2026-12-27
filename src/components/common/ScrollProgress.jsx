import { useScrollProgress } from '../../hooks/useScrollProgress';

/**
 * Custom illustrated scroll-progress bar with a gliding Arc-Reactor / Web-node thumb.
 */
export function ScrollProgress() {
  const progress = useScrollProgress();
  const pct = (progress * 100).toFixed(2);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[80] h-[4px] bg-ink/15 pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="relative h-full bg-gradient-to-r from-mustard via-terracotta to-sage transition-[width] duration-75"
        style={{ width: `${pct}%` }}
      >
        <span
          className="absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-ink bg-mustard shadow-[0_0_10px_rgba(214,179,106,0.75)] flex items-center justify-center"
        >
          <span className="h-1 w-1 rounded-full bg-[#1A1815]" />
        </span>
      </div>
    </div>
  );
}
