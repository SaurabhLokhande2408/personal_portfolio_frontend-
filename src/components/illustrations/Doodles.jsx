export function WavyDivider({ className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 24" fill="none" className="h-5 w-full overflow-visible">
        <path
          d="M0 12 C 90 4, 180 20, 270 12 C 360 4, 450 18, 540 12 C 630 6, 720 19, 810 11 C 900 4, 990 19, 1080 12 C 1130 8, 1170 15, 1200 12"
          stroke="#242321"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.22"
        />
      </svg>
    </div>
  );
}

export function SquiggleUnderline({ color = '#A65E4F', className = '' }) {
  return (
    <svg
      viewBox="0 0 220 16"
      fill="none"
      className={`w-full h-3.5 overflow-visible ${className}`}
      aria-hidden="true"
    >
      <path
        d="M3 10 C 32 3, 55 15, 86 9 C 116 3, 145 14, 178 8 C 194 5, 207 9, 217 6"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandArrow({ className = 'w-12 h-8', flip = false, color = '#242321' }) {
  return (
    <svg
      viewBox="0 0 64 36"
      fill="none"
      className={`${className} ${flip ? 'scale-x-[-1]' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M4 28 C 18 10, 38 6, 56 14"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M48 6 L 57 14.5 L 45 20"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkDoodle({ className = 'w-5 h-5', color = '#D6B36A' }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 2 L 16.5 11.5 L 26 14 L 16.5 16.5 L 14 26 L 11.5 16.5 L 2 14 L 11.5 11.5 Z"
        fill={color}
        stroke="#242321"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
