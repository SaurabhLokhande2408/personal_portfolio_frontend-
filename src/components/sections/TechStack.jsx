import { useState } from 'react';
import { techCategories } from '../../data/technologies';
import { SectionHeading } from '../common/SectionHeading';
import { playHoverTick, playClickPop } from '../../utils/sfx';

const STATUS_STYLE = {
  practical: { label: 'Used', dot: '#89947D', chip: 'border-ink bg-sage/30 text-ink' },
  explored: { label: 'Explored', dot: '#D6B36A', chip: 'border-ink bg-mustard/40 text-ink' },
  learning: { label: 'Learning', dot: '#A65E4F', chip: 'border-ink bg-terracotta/20 text-ink' },
};

const ALL_COUNT = techCategories.reduce((sum, cat) => sum + cat.items.length, 0);

export function TechStack() {
  const [selectedId, setSelectedId] = useState('all');
  const [stageFilter, setStageFilter] = useState('all');
  const [activeTool, setActiveTool] = useState(null);

  const visibleCategories =
    selectedId === 'all'
      ? techCategories
      : techCategories.filter((c) => c.id === selectedId);

  const groups = visibleCategories
    .map((cat) => ({
      ...cat,
      visibleItems:
        stageFilter === 'all'
          ? cat.items
          : cat.items.filter((t) => t.status === stageFilter),
    }))
    .filter((cat) => cat.visibleItems.length > 0 || selectedId !== 'all');

  return (
    <section id="stack" className="relative bg-linen/75 border-y-[1.5px] border-ink/15">
      <div className="chapter-shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <SectionHeading title="Things I work with." underlineColor="#D6B36A" />

          <div className="flex flex-wrap gap-2 lg:mb-10">
            {[
              ['all', 'All', '#242321'],
              ...Object.entries(STATUS_STYLE).map(([k, v]) => [k, v.label, v.dot]),
            ].map(([key, label, dot]) => (
              <button
                key={key}
                type="button"
                onClick={() => setStageFilter(key)}
                className={`inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                  stageFilter === key
                    ? 'bg-ink text-paper shadow-ink-sm'
                    : 'bg-paper text-ink hover:bg-ivory'
                }`}
              >
                {key !== 'all' && (
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-ink"
                    style={{ background: dot }}
                  />
                )}
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Full-width category tabs row — starts on "All" */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedId('all');
              setActiveTool(null);
            }}
            className={`rounded-full border-2 px-4 py-2 font-serif text-sm sm:text-base font-semibold transition ${
              selectedId === 'all'
                ? 'border-ink bg-mustard/75 text-[#242321] shadow-ink-sm -translate-y-0.5'
                : 'border-ink/25 bg-paper text-charcoal hover:border-ink'
            }`}
          >
            All
            <span className="ml-2 font-mono text-[10px] opacity-80">{ALL_COUNT}</span>
          </button>

          {techCategories.map((cat) => {
            const active = cat.id === selectedId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedId(cat.id);
                  setActiveTool(null);
                }}
                className={`rounded-full border-2 px-4 py-2 font-serif text-sm sm:text-base font-semibold transition ${
                  active
                    ? 'border-ink bg-mustard/75 text-[#242321] shadow-ink-sm -translate-y-0.5'
                    : 'border-ink/25 bg-paper text-charcoal hover:border-ink'
                }`}
              >
                {cat.shortName}
                <span className="ml-2 font-mono text-[10px] opacity-75">{cat.items.length}</span>
              </button>
            );
          })}
        </div>

        {/* Clean toolbox sheet showing all or selected category */}
        <div className="paper-card bg-paper p-6 sm:p-10 relative">
          <div className="tape-strip -top-3 right-12" aria-hidden="true" />

          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              {selectedId === 'all'
                ? 'Full Technical Ecosystem'
                : visibleCategories[0]?.name}
            </h3>
          </div>

          <div className="space-y-6">
            {groups.map((cat) => (
              <div
                key={cat.id}
                className={
                  selectedId === 'all'
                    ? 'border-t-[1.5px] border-dashed border-ink/15 pt-5 first:border-t-0 first:pt-0'
                    : ''
                }
              >
                {selectedId === 'all' && (
                  <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brown">
                    {cat.name}
                  </p>
                )}

                <div className="flex flex-wrap gap-2.5">
                  {cat.visibleItems.map((tool) => {
                    const st = STATUS_STYLE[tool.status];
                    const picked = activeTool?.name === tool.name;
                    return (
                      <button
                        key={`${cat.id}-${tool.name}`}
                        type="button"
                        onClick={() => {
                          setActiveTool(tool);
                          playClickPop();
                        }}
                        onMouseEnter={() => {
                          setActiveTool(tool);
                          playHoverTick();
                        }}
                        className={`inline-flex items-center gap-2 rounded-2xl border-2 px-3.5 py-2 transition duration-150 hover:-translate-y-0.5 ${
                          picked
                            ? 'border-ink bg-ivory shadow-ink-sm'
                            : 'border-ink/60 bg-paper shadow-[2px_2px_0_rgba(var(--c-shadow),0.14)] hover:border-ink'
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-ink"
                          style={{ background: st.dot }}
                        />
                        <span className="font-serif text-base sm:text-lg font-semibold text-ink">
                          {tool.name}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-medium ${st.chip}`}
                        >
                          {st.label}
                        </span>
                      </button>
                    );
                  })}
                  {cat.visibleItems.length === 0 && (
                    <p className="font-hand text-2xl text-muted">
                      Nothing in this category matches that filter.
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Single compact live readout bar */}
          <div className="mt-8 rounded-xl border-[1.75px] border-dashed border-ink/35 bg-ivory px-4 py-3 text-sm text-charcoal">
            {activeTool ? (
              <span>
                <strong className="font-serif text-base text-ink">{activeTool.name}:</strong>{' '}
                {activeTool.summary}
              </span>
            ) : (
              <span className="font-mono text-xs text-muted">
                Select any tool to see how I use it.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
