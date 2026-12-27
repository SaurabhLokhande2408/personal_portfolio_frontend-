import { DIMENSION_MAP } from './dimensions';

/**
 * Grounded, zero-warp dimension container.
 * Keeps every section razor-sharp and undistorted while letting the full-viewport
 * DimensionWorldCanvas breathe seamlessly behind it and annotating the margin
 * with the active world's subtle accent identity.
 */
export function DimensionStage({ dimension, children, className = '' }) {
  const dim = DIMENSION_MAP[dimension] || DIMENSION_MAP.about;

  return (
    <div
      data-dimension={dim.id}
      data-dimension-code={dim.code}
      className={`relative z-10 overflow-x-clip ${className}`}
      style={{ '--dim-accent': dim.accent, '--dim-rgb': dim.accentRgb }}
    >
      {children}
    </div>
  );
}
