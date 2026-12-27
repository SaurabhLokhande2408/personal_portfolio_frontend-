import { useEffect, useMemo, useState } from 'react';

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
 * Accepts days: [{ date: 'YYYY-MM-DD', count: number, level: 0..4 }]
 * variant: 'github' | 'leetcode'
 */
export function ContributionHeatmap({ days = [], unitLabel = 'contributions', variant = 'github' }) {
  const [hovered, setHovered] = useState(null);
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
      const sample = week.find(Boolean);
      if (!sample) return;
      const m = new Date(`${sample.date}T00:00:00`).getMonth();
      if (m !== lastMonth && colIdx - lastCol >= 3) {
        labels.push({ colIdx, label: MONTHS[m] });
        lastMonth = m;
        lastCol = colIdx;
      }
    });

    return { weeks: grouped, monthLabels: labels };
  }, [days]);

  if (!weeks.length) return null;

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto pb-1">
        <div className="inline-flex flex-col gap-1 min-w-max">
          {/* Month markers */}
          <div className="flex gap-[2px] sm:gap-[2.5px] pl-0.5 h-4 relative">
            {weeks.map((_, colIdx) => {
              const hit = monthLabels.find((m) => m.colIdx === colIdx);
              return (
                <div key={colIdx} className="w-[9.5px] xl:w-[10px] relative">
                  {hit && (
                    <span className="absolute left-0 top-0 font-mono text-[9px] text-muted whitespace-nowrap">
                      {hit.label}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Grid columns (weeks) */}
          <div className="flex gap-[2px] sm:gap-[2.5px]">
            {weeks.map((week, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-[2px] sm:gap-[2.5px]">
                {Array.from({ length: 7 }, (_, rowIdx) => {
                  const cell = week[rowIdx];
                  if (!cell) {
                    return <span key={rowIdx} className="h-[9.5px] w-[9.5px] xl:h-[10px] xl:w-[10px]" />;
                  }
                  const lvl = Math.min(4, Math.max(0, cell.level ?? (cell.count > 0 ? Math.min(4, Math.ceil(cell.count / 3)) : 0)));
                  return (
                    <button
                      key={cell.date}
                      type="button"
                      onMouseEnter={() => setHovered(cell)}
                      onFocus={() => setHovered(cell)}
                      onMouseLeave={() => setHovered(null)}
                      aria-label={`${cell.count} ${unitLabel} on ${cell.date}`}
                      className="h-[9.5px] w-[9.5px] xl:h-[10px] xl:w-[10px] rounded-[2px] border border-black/[0.06] transition-transform hover:scale-125 hover:border-ink"
                      style={{ backgroundColor: colors[lvl] }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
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
