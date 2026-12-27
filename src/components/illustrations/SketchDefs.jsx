/* Global invisible SVG definitions giving ink illustrations an authentic
   hand-drawn wobble and cross-hatch pattern. */
export function SketchDefs() {
  return (
    <svg className="sr-only" aria-hidden="true" width="0" height="0">
      <defs>
        <filter id="ink-wobble" x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.35" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <pattern id="hatch-sage" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#89947D" strokeWidth="1.2" opacity="0.45" />
        </pattern>
        <pattern id="hatch-mustard" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#D6B36A" strokeWidth="1.3" opacity="0.55" />
        </pattern>
        <pattern id="hatch-terracotta" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#A65E4F" strokeWidth="1.1" opacity="0.4" />
        </pattern>
      </defs>
    </svg>
  );
}
