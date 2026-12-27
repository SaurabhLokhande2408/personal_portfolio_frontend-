export function TechBadge({ label, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 ${className}`}
    >
      {label}
    </span>
  );
}
