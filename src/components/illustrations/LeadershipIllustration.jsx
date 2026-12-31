export function LeadershipIllustration() {
  return (
    <svg
      viewBox="0 0 500 340"
      fill="none"
      className="w-full h-auto overflow-visible"
      role="img"
      aria-label="Animated hand-drawn illustration of Saurabh taking the stage as AWS Student Builder Group Lead and teaching students"
    >
      <defs>
        <linearGradient id="stage-spot-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D6B36A" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#D6B36A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="stage-spot-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A65E4F" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#A65E4F" stopOpacity="0" />
        </linearGradient>
        <style>{`
          @keyframes leadSpotPulse {
            0%, 100% { opacity: 0.72; }
            50% { opacity: 1; }
          }
          @keyframes leadBreathe {
            0%, 100% { transform: scaleY(1) translateY(0px); }
            50% { transform: scaleY(1.018) translateY(-1px); }
          }
          @keyframes leadHeadBob {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(1.6px) rotate(1deg); }
          }
          @keyframes leadArmGesture {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(-10deg); }
          }
          @keyframes leadSoundWave {
            0% { opacity: 0.9; transform: scale(0.8); }
            100% { opacity: 0; transform: scale(1.45); }
          }
          @keyframes leadHandRaise {
            0%, 58%, 100% { transform: translateY(0px) rotate(0deg); }
            24%, 44% { transform: translateY(-6px) rotate(-5deg); }
          }
          @keyframes leadFloatNote {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }
          @keyframes leadNod {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-2.4px); }
          }
          @keyframes leadScreenGlow {
            0%, 100% { opacity: 0.12; }
            50% { opacity: 0.25; }
          }
          @keyframes leadBlink {
            0%, 42%, 46%, 92%, 96%, 100% { transform: scaleY(1); }
            44%, 94% { transform: scaleY(0.12); }
          }
          .lead-spot { animation: leadSpotPulse 4.2s ease-in-out infinite; }
          .lead-spot-alt { animation: leadSpotPulse 5.1s ease-in-out 1.1s infinite; }
          .lead-breathe {
            transform-box: fill-box;
            transform-origin: center bottom;
            animation: leadBreathe 3.2s ease-in-out infinite;
          }
          .lead-head {
            transform-box: fill-box;
            transform-origin: center bottom;
            animation: leadHeadBob 2.8s ease-in-out infinite;
          }
          .lead-blink {
            transform-box: fill-box;
            transform-origin: center;
            animation: leadBlink 4.8s ease-in-out infinite;
          }
          .lead-arm {
            transform-box: fill-box;
            transform-origin: left bottom;
            animation: leadArmGesture 2.4s ease-in-out infinite;
          }
          .lead-wave-1 {
            transform-box: fill-box;
            transform-origin: right center;
            animation: leadSoundWave 1.8s ease-out infinite;
          }
          .lead-wave-2 {
            transform-box: fill-box;
            transform-origin: right center;
            animation: leadSoundWave 1.8s ease-out 0.6s infinite;
          }
          .lead-hand-raise {
            transform-box: fill-box;
            transform-origin: bottom left;
            animation: leadHandRaise 4.2s ease-in-out infinite;
          }
          .lead-float-1 { animation: leadFloatNote 3.6s ease-in-out infinite; }
          .lead-float-2 { animation: leadFloatNote 4.2s ease-in-out 1.1s infinite; }
          .lead-float-3 { animation: leadFloatNote 3.9s ease-in-out 0.5s infinite; }
          .lead-nod-1 { animation: leadNod 2.8s ease-in-out infinite; }
          .lead-nod-2 { animation: leadNod 3.3s ease-in-out 0.7s infinite; }
          .lead-nod-3 { animation: leadNod 3.0s ease-in-out 1.3s infinite; }
          .lead-screen-glow { animation: leadScreenGlow 3.2s ease-in-out infinite; }
        `}</style>
      </defs>

      {/* === SOFT OVERHEAD STAGE SPOTLIGHTS === */}
      <g className="pointer-events-none">
        <polygon points="102,14 34,218 190,218" fill="url(#stage-spot-left)" className="lead-spot" />
        <polygon points="300,14 195,218 405,218" fill="url(#stage-spot-right)" className="lead-spot-alt" />
        {/* Stage rig lights at top */}
        <line x1="48" y1="10" x2="452" y2="10" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />
        <rect x="92" y="6" width="20" height="9" rx="3" fill="#242321" />
        <circle cx="102" cy="17" r="4" fill="#D6B36A" stroke="#242321" strokeWidth="1.5" />
        <rect x="290" y="6" width="20" height="9" rx="3" fill="#242321" />
        <circle cx="300" cy="17" r="4" fill="#E08470" stroke="#242321" strokeWidth="1.5" />
      </g>

      <g filter="url(#ink-wobble)">
        {/* === BIG STAGE PROJECTION SCREEN (generic teaching board) === */}
        <rect x="176" y="42" width="236" height="128" rx="12" fill="#FFFDF9" stroke="#242321" strokeWidth="2.5" />
        <rect x="187" y="53" width="214" height="106" rx="6" fill="#F1ECE2" stroke="#242321" strokeWidth="1.6" />
        <rect x="187" y="53" width="214" height="106" rx="6" fill="#D6B36A" className="lead-screen-glow" />

        {/* Screen top mini badge */}
        <rect x="198" y="61" width="76" height="14" rx="7" fill="#A65E4F" stroke="#242321" strokeWidth="1.3" />

        {/* Live cloud architecture diagram on screen */}
        <path
          d="M276 109 C263 109 258 99 264 92 C267 83 277 81 284 86 C290 74 307 74 315 84 C326 83 335 91 331 101 C334 106 328 109 321 109 Z"
          fill="#D6B36A"
          fillOpacity="0.82"
          stroke="#242321"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M261 99 H236" stroke="#242321" strokeWidth="1.7" className="animate-draw-dash" />
        <path d="M333 99 H358" stroke="#242321" strokeWidth="1.7" className="animate-draw-dash" />
        <path d="M297 111 V126" stroke="#242321" strokeWidth="1.7" className="animate-draw-dash" />

        <rect x="199" y="88" width="36" height="22" rx="6" fill="#FFFDF9" stroke="#242321" strokeWidth="1.6" />
        <rect x="358" y="88" width="34" height="22" rx="6" fill="#89947D" fillOpacity="0.65" stroke="#242321" strokeWidth="1.6" />
        <rect x="267" y="126" width="60" height="22" rx="6" fill="#FFFDF9" stroke="#242321" strokeWidth="1.6" />

        {/* === ELEVATED STAGE PLATFORM === */}
        <polygon points="32,216 468,216 480,227 20,227" fill="#D6B36A" fillOpacity="0.48" stroke="#242321" strokeWidth="2.3" strokeLinejoin="round" />
        <rect x="20" y="227" width="460" height="12" rx="3" fill="#795548" fillOpacity="0.34" stroke="#242321" strokeWidth="2" />

        {/* === SPEAKER PODIUM === */}
        <g transform="translate(132, 162)">
          <rect x="4" y="8" width="32" height="46" rx="4" fill="#FFFDF9" stroke="#242321" strokeWidth="2.1" />
          <polygon points="0,8 40,8 36,0 4,0" fill="#D6B36A" fillOpacity="0.72" stroke="#242321" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 0 C22 -9 16 -14 11 -14" stroke="#242321" strokeWidth="1.9" fill="none" strokeLinecap="round" />
          <circle cx="10" cy="-14" r="2.8" fill="#242321" />
        </g>

        {/* === SAURABH (LEAD) ON STAGE — outer <g> positions, inner <g> animates! === */}
        <g transform="translate(64, 92)">
          <g className="lead-breathe">
            {/* Legs */}
            <line x1="28" y1="98" x2="25" y2="122" stroke="#242321" strokeWidth="6" strokeLinecap="round" />
            <line x1="42" y1="98" x2="45" y2="122" stroke="#242321" strokeWidth="6" strokeLinecap="round" />
            {/* Shoes */}
            <ellipse cx="23" cy="123" rx="7" ry="3.5" fill="#242321" />
            <ellipse cx="47" cy="123" rx="7" ry="3.5" fill="#242321" />

            {/* Jacket torso */}
            <path
              d="M12 100 C14 54 22 44 35 44 C48 44 56 54 58 100 Z"
              fill="#A65E4F"
              stroke="#242321"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Crisp inner shirt V */}
            <path d="M29 45 L35 64 L41 45 Z" fill="#FFFDF9" stroke="#242321" strokeWidth="1.6" />

            {/* Right arm pointing toward the board (gestures cleanly!) */}
            <g className="lead-arm">
              <path d="M51 62 L94 38" stroke="#A65E4F" strokeWidth="10" strokeLinecap="round" />
              <path d="M51 62 L94 38" stroke="#242321" strokeWidth="2.1" strokeLinecap="round" />
              <circle cx="97" cy="36" r="4.8" fill="#F0D2B6" stroke="#242321" strokeWidth="1.8" />
              <line x1="99" y1="35" x2="108" y2="29" stroke="#242321" strokeWidth="2.3" strokeLinecap="round" />
            </g>

            {/* Left arm holding handheld mic */}
            <path d="M18 62 L4 48" stroke="#A65E4F" strokeWidth="9" strokeLinecap="round" />
            <path d="M18 62 L4 48" stroke="#242321" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="2" cy="46" r="4.5" fill="#F0D2B6" stroke="#242321" strokeWidth="1.8" />
            <rect x="-2" y="34" width="6" height="10" rx="2" fill="#242321" />
            <circle cx="1" cy="31" r="4" fill="#45413D" stroke="#242321" strokeWidth="1.6" />

            {/* Radiating soundwaves on the left of the mic */}
            <g transform="translate(-14, 31)">
              <path d="M4 -8 Q-4 0 4 8" stroke="#A65E4F" strokeWidth="2" strokeLinecap="round" fill="none" className="lead-wave-1" />
              <path d="M-2 -12 Q-12 0 -2 12" stroke="#D6B36A" strokeWidth="1.8" strokeLinecap="round" fill="none" className="lead-wave-2" />
            </g>

            {/* Head (gentle bob + glasses + blinking eyes!) */}
            <g className="lead-head">
              <circle cx="35" cy="24" r="19" fill="#F0D2B6" stroke="#242321" strokeWidth="2.4" />
              <path d="M16 21 C16 2 53 1 54 22 C44 12 26 12 16 21 Z" fill="#242321" />
              <rect x="21" y="19" width="11" height="8" rx="3" fill="#FFFDF9" fillOpacity="0.45" stroke="#242321" strokeWidth="1.8" />
              <rect x="38" y="19" width="11" height="8" rx="3" fill="#FFFDF9" fillOpacity="0.45" stroke="#242321" strokeWidth="1.8" />
              <line x1="32" y1="23" x2="38" y2="23" stroke="#242321" strokeWidth="1.8" />
              <g className="lead-blink">
                <circle cx="26.5" cy="23" r="1.9" fill="#242321" />
                <circle cx="43.5" cy="23" r="1.9" fill="#242321" />
              </g>
              <path d="M29 33 Q35 38 41 33" stroke="#242321" strokeWidth="2" strokeLinecap="round" fill="none" />
            </g>
          </g>
        </g>

        {/* === FLOATING IDEA / CODE / COMMUNITY BADGES (spaced clear of screen & speaker!) === */}
        <g transform="translate(454, 62)">
          <g className="lead-float-1">
            <circle cx="0" cy="0" r="19" fill="#FFFDF9" stroke="#242321" strokeWidth="2" />
            <circle cx="0" cy="-2" r="6.5" fill="#D6B36A" stroke="#242321" strokeWidth="1.6" />
            <rect x="-3" y="4" width="6" height="4" rx="1" fill="#45413D" />
            <path d="M0 -13 V-11 M-11 -2 H-9 M9 -2 H11" stroke="#A65E4F" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </g>

        <g transform="translate(42, 46)">
          <g className="lead-float-2">
            <rect x="-22" y="-12" width="44" height="24" rx="10" fill="#FFFDF9" stroke="#242321" strokeWidth="1.9" />
            <text x="0" y="3.5" textAnchor="middle" fill="#A65E4F" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
              &lt;/&gt;
            </text>
          </g>
        </g>

        <g transform="translate(454, 148)">
          <g className="lead-float-3">
            <rect x="-24" y="-12" width="48" height="24" rx="12" fill="#89947D" fillOpacity="0.45" stroke="#242321" strokeWidth="1.8" />
            <text x="0" y="3.5" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
              350+
            </text>
          </g>
        </g>

        {/* === BACK-ROW AUDIENCE SILHOUETTES === */}
        {[92, 166, 240, 314, 388].map((ax, i) => (
          <g key={`back-${i}`} transform={`translate(${ax}, 244)`} opacity="0.52">
            <circle cx="18" cy="12" r="10.5" fill="#D6B36A" stroke="#242321" strokeWidth="1.7" />
            <path d="M4 34 C6 23 11 20 18 20 C25 20 30 23 32 34 Z" fill={i % 2 === 0 ? '#89947D' : '#795548'} stroke="#242321" strokeWidth="1.6" />
          </g>
        ))}

        {/* === FRONT-ROW ENGAGED STUDENTS — outer <g> positions, inner <g> animates! === */}
        {[
          { x: 48, color: '#89947D', hair: '#242321', cls: 'lead-nod-1' },
          { x: 138, color: '#D6B36A', hair: '#795548', cls: 'lead-nod-2', raiseHand: true },
          { x: 228, color: '#A65E4F', hair: '#242321', cls: 'lead-nod-3' },
          { x: 318, color: '#89947D', hair: '#795548', cls: 'lead-nod-1' },
          { x: 408, color: '#D6B36A', hair: '#242321', cls: 'lead-nod-2' },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x}, 256)`}>
            <g className={p.cls}>
              {p.raiseHand && (
                <g className="lead-hand-raise">
                  <path d="M36 28 L46 -2" stroke={p.color} strokeWidth="7" strokeLinecap="round" />
                  <path d="M36 28 L46 -2" stroke="#242321" strokeWidth="1.9" strokeLinecap="round" />
                  <circle cx="47" cy="-4" r="4" fill="#F0D2B6" stroke="#242321" strokeWidth="1.6" />
                </g>
              )}
              <circle cx="22" cy="14" r="12.5" fill="#F0D2B6" stroke="#242321" strokeWidth="2.1" />
              <path d="M10 12 C11 0 33 0 34 12 C27 6 17 6 10 12 Z" fill={p.hair} />
              <path
                d="M4 54 C6 31 13 26 22 26 C31 26 38 31 40 54 Z"
                fill={p.color}
                stroke="#242321"
                strokeWidth="2.1"
              />
              <rect x="9" y="40" width="26" height="14" rx="3" fill="#FFFDF9" stroke="#242321" strokeWidth="1.7" />
            </g>
          </g>
        ))}

        {/* Floor line */}
        <path d="M18 310 H482" stroke="#242321" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      </g>

      {/* === CRISP LABELS (outside wobble filter for razor readability) === */}
      <text x="236" y="71" textAnchor="middle" fill="#FFFDF9" fontFamily="JetBrains Mono, monospace" fontSize="6.8" fontWeight="700" letterSpacing="0.08em">
        AWS SBG LEAD
      </text>
      <text x="297" y="99" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.2" fontWeight="700">
        CLOUD
      </text>
      <text x="217" y="102" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">
        EC2
      </text>
      <text x="375" y="102" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">
        AI/ML
      </text>
      <text x="297" y="140" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fontWeight="700">
        BUILDERS
      </text>
      <text x="152" y="191" textAnchor="middle" fill="#795548" fontFamily="JetBrains Mono, monospace" fontSize="6.2" fontWeight="700">
        SBG
      </text>
      <text x="250" y="331" textAnchor="middle" fill="#795548" fontFamily="Caveat, cursive" fontSize="18" fontWeight="700">
        Leading, teaching &amp; building together · RMDSTIC AWS SBG
      </text>
    </svg>
  );
}
