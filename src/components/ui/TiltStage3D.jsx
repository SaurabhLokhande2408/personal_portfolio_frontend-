/**
 * Grounded paper wrapper — no intrusive cursor-tilt on hover.
 * Motion now lives purposefully in scroll-driven parallax & continuous illustration loops.
 */
export function TiltStage3D({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}
