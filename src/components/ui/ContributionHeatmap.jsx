import { useEffect, useMemo, useRef, useState } from 'react';

const PALETTES = {
  light: {
    // Official GitHub light-mode contribution colors
    github: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'],
    // Official LeetCode light-mode submission heatmap colors
    leetcode: ['#ebedf0', '#aceebb', '#4ac26b', '#2da44e', '#116329'],
  },
  dark: {
    // Official GitHub dark-mode contribution colors
    github: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
    // Official LeetCode dark-mode submission heatmap colors
    leetcode: ['#282828', '#0e4429', '#006d32', '#26a641', '#39d353'],
  },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Official-palette contribution heatmap.
 * Fits all 53 weeks cleanly on desktop (no right-edge cutoff of Dec/Jan!)
 * and auto-scrolls to the latest (rightmost) weeks on narrow mobile viewports.
 * Accepts days: [{ date: 'YYYY-MM-DD', count: number, level: 0..4 }]
 * variant: 'github' | 'leetcode'
 */
export function ContributionHeatmap({ days = [], unitLabel = 'contributions', variant = 'github' }) {
  const [hovered, setHovered] = useState(null);
  const scrollRef = useRef(null);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );

  useEffect(() => {
    const sync = () => setIsDark(document.documentElement.classList.contains('dark'));
    window.addEventListener('themechange', sync);
    sync();
    return () => window.removeEventListener('themechange', sync);
  }, []);

  const mode = isDark ? 'dark' : 'light';
  const colors = PALETTES[mode][variant] || PALETTES[mode].github;

  const { weeks, monthLabels } = useMemo(() => {
    if (!days.length) return { weeks: [], monthLabels: [] };
    const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));

    const firstDay = new Date(`${sorted[0].date}T00:00:00`);
    const padStart = firstDay.getDay();
    const padded = [
      ...Array.from({ length: padStart }, () => null),
      ...sorted,
    ];

    const grouped = [];
    for (let i = 0; i < padded.length; i += 7) {
      grouped.push(padded.slice(i, i + 7));
    }

    const labels = [];
    let lastMonth = -1;
    let lastCol = -4;
    grouped.forEach((week, colIdx) => {
      // Check the last non-null day in the column so transition weeks (e.g. Dec 27 -> Jan 2)
      // label the new month cleanly on the right side too.
      const firstSample = week.find(Boolean);
      const lastSample = [...week].reverse().find(Boolean);
      if (!firstSample || !lastSample) return;
      const sample = colIdx === grouped.length - 1 ? lastSample : firstSample;
      const m = new Date(`${sample.date}T00:00:00`).getMonth();
      if (m !== lastMonth && (colIdx - lastCol >= 3 || colIdx === grouped.length - 1)) {
        labels.push({ colIdx, label: MONTHS[m], alignRight: colIdx >= grouped.length - 2 });
        lastMonth = m;
        lastCol = colIdx;
      }
    });

    return { weeks: grouped, monthLabels: labels };
  }, [days]);

  // Whenever the grid renders on smaller screens where horizontal scroll exists,
  // default the scroll position to the FAR RIGHT so the latest months & today are always visible.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = el.scrollWidth;
  }, [weeks.length]);

  if (!weeks.length) return null;

  return (
    <div className="space-y-3">
      <div ref={scrollRef} className="overflow-x-auto pb-1">
        <div
          className="grid gap-[2px] min-w-[460px] w-full"
          style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
        >
          {/* Month markers aligned exactly to each week column */}
          {weeks.map((_, colIdx) => {
            const hit = monthLabels.find((m) => m.colIdx === colIdx);
            return (
              <div key={`m-${colIdx}`} className="relative h-4">
                {hit && (
                  <span
                    className={`absolute top-0 font-mono text-[8.5px] sm:text-[9px] text-muted whitespace-nowrap ${
                      hit.alignRight ? 'right-0' : 'left-0'
                    }`}
                  >
                    {hit.label}
                  </span>
                )}
              </div>
            );
          })}

          {/* Week columns — each square scales fluidly with aspect-square so all 53 weeks fit! */}
          {weeks.map((week, colIdx) => (
            <div key={`w-${colIdx}`} className="flex flex-col gap-[2px]">
              {Array.from({ length: 7 }, (_, rowIdx) => {
                const cell = week[rowIdx];
                if (!cell) {
                  return <span key={rowIdx} className="w-full aspect-square" />;
                }
                const lvl = Math.min(
                  4,
                  Math.max(0, cell.level ?? (cell.count > 0 ? Math.min(4, Math.ceil(cell.count / 3)) : 0))
                );
                return (
                  <button
                    key={cell.date}
                    type="button"
                    onMouseEnter={() => setHovered(cell)}
                    onFocus={() => setHovered(cell)}
                    onMouseLeave={() => setHovered(null)}
                    aria-label={`${cell.count} ${unitLabel} on ${cell.date}`}
                    className="w-full aspect-square rounded-[2px] border border-black/[0.06] transition-transform hover:scale-125 hover:border-ink"
                    style={{ backgroundColor: colors[lvl] }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Tooltip / Legend strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-charcoal">
        <span>
          {hovered ? (
            <>
              <strong className="text-ink">{hovered.count}</strong> {unitLabel} on{' '}
              <span className="text-brown">{hovered.date}</span>
            </>
          ) : (
            <span className="text-muted">Hover a square to inspect daily activity</span>
          )}
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] text-muted">
          Less
          {colors.map((hex) => (
            <span
              key={hex}
              className="h-2.5 w-2.5 rounded-[2px] border border-black/10"
              style={{ backgroundColor: hex }}
            />
          ))}
          More
        </span>
      </div>
    </div>
  );
}
