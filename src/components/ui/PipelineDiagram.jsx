import { ArrowRight } from 'lucide-react';

export function PipelineDiagram({ steps = [], compact = false }) {
  if (!steps.length) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((node, idx) => (
        <div key={`${node.step}-${node.label}`} className="flex items-center gap-2">
          <div
            className={`rounded-xl border-[1.75px] border-ink bg-paper ${
              compact ? 'px-2.5 py-1' : 'px-3.5 py-2'
            } flex items-center gap-2 shadow-[2px_2px_0_rgba(36,35,33,0.14)]`}
          >
            <span className="font-mono text-[10px] font-semibold text-terracotta">
              {node.step}
            </span>
            <span className={compact ? 'text-[11px] font-medium text-ink' : 'text-xs font-semibold text-ink'}>
              {node.label}
            </span>
          </div>
          {idx < steps.length - 1 && (
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brown" aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  );
}
