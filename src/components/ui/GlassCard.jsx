export function GlassCard({ children, className = '', hover = false }) {
  return (
    <div
      className={`tech-surface rounded-2xl p-6 ${
        hover ? 'transition duration-300 hover:border-cyan/35 hover:shadow-glow' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
