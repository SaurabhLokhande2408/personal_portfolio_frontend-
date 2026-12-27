export function AboutIllustration() {
  return (
    <svg
      viewBox="0 0 420 340"
      fill="none"
      className="w-full h-auto overflow-visible"
      role="img"
      aria-label="Hand-drawn illustration of an engineer sketching ideas on a journal notebook"
    >
      <g filter="url(#ink-wobble)">
        {/* Open sketchbook base */}
        <rect x="34" y="42" width="352" height="248" rx="18" fill="#FFFDF9" stroke="#242321" strokeWidth="2.5" />
        <line x1="210" y1="42" x2="210" y2="290" stroke="#242321" strokeWidth="2" strokeDasharray="4 4" />

        {/* Masking tape corners */}
        <rect x="18" y="34" width="52" height="16" fill="#D6B36A" opacity="0.6" stroke="#242321" strokeWidth="1.2" transform="rotate(-18 44 42)" />
        <rect x="350" y="34" width="52" height="16" fill="#89947D" opacity="0.55" stroke="#242321" strokeWidth="1.2" transform="rotate(14 376 42)" />

        {/* Left page: Lightbulb + thinking sketch */}
        <g transform="translate(74, 80)">
          <circle cx="48" cy="48" r="32" fill="#D6B36A" fillOpacity="0.45" stroke="#242321" strokeWidth="2.3" />
          <path d="M36 76 L60 76 L56 96 L40 96 Z" fill="#89947D" stroke="#242321" strokeWidth="2.2" />
          <line x1="48" y1="6" x2="48" y2="-6" stroke="#A65E4F" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="12" y1="22" x2="2" y2="14" stroke="#A65E4F" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="84" y1="22" x2="94" y2="14" stroke="#A65E4F" strokeWidth="2.4" strokeLinecap="round" />
          {/* Filament doodle */}
          <path d="M40 52 C42 40 54 40 56 52" stroke="#242321" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Left page sketch lines */}
        <path d="M62 208 H172" stroke="#242321" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />
        <path d="M62 226 H156" stroke="#242321" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />
        <path d="M62 244 H168" stroke="#242321" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />

        {/* Right page: KAIZEN loop diagram */}
        <g transform="translate(238, 78)">
          <circle cx="62" cy="68" r="46" stroke="#A65E4F" strokeWidth="2.4" className="animate-draw-dash" />
          <rect x="34" y="10" width="56" height="24" rx="10" fill="#89947D" stroke="#242321" strokeWidth="2" />
          <rect x="84" y="56" width="54" height="24" rx="10" fill="#D6B36A" stroke="#242321" strokeWidth="2" />
          <rect x="34" y="102" width="56" height="24" rx="10" fill="#A65E4F" stroke="#242321" strokeWidth="2" />
          <rect x="-12" y="56" width="52" height="24" rx="10" fill="#FFFDF9" stroke="#242321" strokeWidth="2" />
        </g>

        {/* Resting pencil below notebook */}
        <g transform="translate(88, 304) rotate(2)">
          <rect x="0" y="0" width="186" height="14" rx="3" fill="#D6B36A" stroke="#242321" strokeWidth="2" />
          <polygon points="186,0 212,7 186,14" fill="#F0D2B6" stroke="#242321" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="204,4.8 212,7 204,9.2" fill="#242321" />
          <rect x="-14" y="0" width="14" height="14" rx="3" fill="#A65E4F" stroke="#242321" strokeWidth="2" />
        </g>
      </g>

      {/* Crisp text labels */}
      <text x="122" y="196" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="19" fontWeight="600">
        curiosity first
      </text>
      <text x="300" y="104" textAnchor="middle" fill="#FFFDF9" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
        LEARN
      </text>
      <text x="349" y="150" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
        BUILD
      </text>
      <text x="300" y="196" textAnchor="middle" fill="#FFFDF9" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">
        TEST
      </text>
      <text x="252" y="150" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="600">
        ITERATE
      </text>
      <text x="300" y="252" textAnchor="middle" fill="#795548" fontFamily="Caveat, cursive" fontSize="22" fontWeight="600">
        the builder loop
      </text>
    </svg>
  );
}
