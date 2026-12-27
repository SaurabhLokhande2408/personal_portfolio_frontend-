import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { TechBadge } from './TechBadge';

export function TimelineItem({ stage, expanded, onToggle, index }) {
  return (
    <div className="relative pl-10 sm:pl-14">
      {/* Vertical node dot */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-label={`Toggle ${stage.title} milestone`}
        className="absolute left-0 top-4 flex h-7 w-7 items-center justify-center rounded-full border bg-obsidian transition"
        style={{
          borderColor: expanded ? stage.accent : 'rgba(148,163,184,0.28)',
          boxShadow: expanded ? `0 0 18px ${stage.accent}55` : 'none',
        }}
      >
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: stage.accent }}
        />
      </button>

      <div
        className={`tech-surface rounded-2xl transition duration-300 ${
          expanded ? 'border-cyan/35 shadow-glow' : 'hover:border-white/25'
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          className="flex w-full items-start justify-between gap-4 p-5 sm:p-6 text-left"
          aria-expanded={expanded}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest">
              <span style={{ color: stage.accent }}>{stage.phase}</span>
              <span className="text-muted">·</span>
              <span className="text-muted">{stage.tag}</span>
            </div>
            <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-bright">
              {stage.title}
            </h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">{stage.summary}</p>
          </div>
          <ChevronDown
            className={`mt-1 h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${
              expanded ? 'rotate-180 text-cyan' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key={`${stage.id}-details`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-line px-5 pb-6 pt-4 sm:px-6">
                <ul className="space-y-2 text-sm text-slate-300">
                  {stage.details.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: stage.accent }}
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {stage.technologies.map((tech) => (
                    <TechBadge key={`${index}-${tech}`} label={tech} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
