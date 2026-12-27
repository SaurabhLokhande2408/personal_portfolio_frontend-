export function ContactIllustration() {
  return (
    <svg
      viewBox="0 0 380 200"
      fill="none"
      className="w-full h-auto overflow-visible"
      role="img"
      aria-label="Hand-drawn envelope and paper airplane illustration"
    >
      <g filter="url(#ink-wobble)">
        {/* Flight trail */}
        <path
          d="M126 112 C164 134 198 62 252 68"
          stroke="#A65E4F"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="6 6"
          className="animate-draw-dash"
        />
        {/* Envelope */}
        <g transform="translate(26, 76) rotate(-5)">
          <rect width="106" height="72" rx="8" fill="#FFFDF9" stroke="#242321" strokeWidth="2.4" />
          <path d="M4 6 L53 46 L102 6" stroke="#242321" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="53" cy="44" r="9" fill="#A65E4F" stroke="#242321" strokeWidth="1.9" />
        </g>
        {/* Paper airplane (outer translate, inner animation) */}
        <g transform="translate(256, 36) rotate(-8)">
          <g className="animate-gentle-bob">
            <polygon points="0,34 88,0 56,56 36,36" fill="#D6B36A" fillOpacity="0.72" stroke="#242321" strokeWidth="2.4" strokeLinejoin="round" />
            <line x1="88" y1="0" x2="36" y2="36" stroke="#242321" strokeWidth="2" />
          </g>
        </g>
        {/* Tiny sparkles */}
        <path d="M336 122 L339 129 L346 132 L339 135 L336 142 L333 135 L326 132 L333 129 Z" fill="#89947D" stroke="#242321" strokeWidth="1.4" />
      </g>
      <text x="192" y="176" textAnchor="middle" fill="#795548" fontFamily="Caveat, cursive" fontSize="22" fontWeight="600">
        drop a note, say hello!
      </text>
    </svg>
  );
}
