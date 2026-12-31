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
          @keyframes leadArmGesture {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(-11deg); }
          }
          @keyframes leadSoundWave {
            0% { opacity: 0.9; transform: scale(0.8); }
            100% { opacity: 0; transform: scale(1.45); }
          }
          @keyframes leadHandRaise {
            0%, 60%, 100% { transform: translateY(0px) rotate(0deg); }
            25%, 45% { transform: translateY(-7px) rotate(-6deg); }
          }
          @keyframes leadFloatNote {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.85; }
            50% { transform: translateY(-9px) rotate(6deg); opacity: 1; }
          }
          @keyframes leadNod {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-2.4px); }
          }
          @keyframes leadScreenGlow {
            0%, 100% { opacity: 0.14; }
            50% { opacity: 0.28; }
          }
          .lead-spot { animation: leadSpotPulse 4.2s ease-in-out infinite; }
          .lead-spot-alt { animation: leadSpotPulse 5.1s ease-in-out 1.1s infinite; }
          .lead-arm {
            transform-box: fill-box;
            transform-origin: left center;
            animation: leadArmGesture 2.4s ease-in-out infinite;
          }
          .lead-wave-1 {
            transform-box: fill-box;
            transform-origin: left center;
            animation: leadSoundWave 1.8s ease-out infinite;
          }
          .lead-wave-2 {
            transform-box: fill-box;
            transform-origin: left center;
            animation: leadSoundWave 1.8s ease-out 0.6s infinite;
          }
          .lead-hand-raise {
            transform-box: fill-box;
            transform-origin: bottom center;
            animation: leadHandRaise 4.4s ease-in-out infinite;
          }
          .lead-float-1 { animation: leadFloatNote 3.6s ease-in-out infinite; }
          .lead-float-2 { animation: leadFloatNote 4.2s ease-in-out 1.2s infinite; }
          .lead-float-3 { animation: leadFloatNote 3.9s ease-in-out 0.6s infinite; }
          .lead-nod-1 { animation: leadNod 2.8s ease-in-out infinite; }
          .lead-nod-2 { animation: leadNod 3.3s ease-in-out 0.7s infinite; }
          .lead-nod-3 { animation: leadNod 3.0s ease-in-out 1.3s infinite; }
          .lead-screen-glow { animation: leadScreenGlow 3.2s ease-in-out infinite; }
        `}</style>
      </defs>

      {/* === SOFT OVERHEAD STAGE SPOTLIGHTS === */}
      <g className="pointer-events-none">
        <polygon points="108,8 48,224 222,224" fill="url(#stage-spot-left)" className="lead-spot" />
        <polygon points="318,8 220,224 416,224" fill="url(#stage-spot-right)" className="lead-spot-alt" />
        {/* Stage rig lights at top */}
        <line x1="60" y1="10" x2="440" y2="10" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" opacity="0.45" />
        <rect x="98" y="6" width="20" height="10" rx="3" fill="#242321" />
        <circle cx="108" cy="18" r="4.5" fill="#D6B36A" stroke="#242321" strokeWidth="1.5" />
        <rect x="308" y="6" width="20" height="10" rx="3" fill="#242321" />
        <circle cx="318" cy="18" r="4.5" fill="#E08470" stroke="#242321" strokeWidth="1.5" />
      </g>

      <g filter="url(#ink-wobble)">
        {/* === BIG STAGE PROJECTION SCREEN (generic teaching board!) === */}
        <rect x="172" y="34" width="256" height="136" rx="12" fill="#FFFDF9" stroke="#242321" strokeWidth="2.6" />
        <rect x="184" y="46" width="232" height="112" rx="6" fill="#F1ECE2" stroke="#242321" strokeWidth="1.6" />
        {/* Subtle pulsing backlight wash on screen */}
        <rect x="184" y="46" width="232" height="112" rx="6" fill="#D6B36A" className="lead-screen-glow" />

        {/* Screen top mini badge */}
        <rect x="196" y="54" width="76" height="14" rx="7" fill="#A65E4F" stroke="#242321" strokeWidth="1.3" />
        {/* Live cloud architecture diagram drawn on screen */}
        <path
          d="M278 106 C264 106 259 95 265 87 C268 78 279 76 286 81 C292 68 310 68 319 79 C331 78 340 87 336 97 C339 103 333 106 326 106 Z"
          fill="#D6B36A"
          fillOpacity="0.82"
          stroke="#242321"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Animated dashed flow lines from cloud to mini service blocks */}
        <path d="M262 96 H232" stroke="#242321" strokeWidth="1.8" className="animate-draw-dash" />
        <path d="M338 96 H368" stroke="#242321" strokeWidth="1.8" className="animate-draw-dash" />
        <path d="M300 108 V124" stroke="#242321" strokeWidth="1.8" className="animate-draw-dash" />

        <rect x="200" y="84" width="32" height="24" rx="6" fill="#FFFDF9" stroke="#242321" strokeWidth="1.7" />
        <rect x="368" y="84" width="34" height="24" rx="6" fill="#89947D" fillOpacity="0.65" stroke="#242321" strokeWidth="1.7" />
        <rect x="272" y="124" width="56" height="22" rx="6" fill="#FFFDF9" stroke="#242321" strokeWidth="1.7" />

        {/* === ELEVATED STAGE PLATFORM === */}
        <polygon points="36,214 464,214 476,226 24,226" fill="#D6B36A" fillOpacity="0.45" stroke="#242321" strokeWidth="2.3" strokeLinejoin="round" />
        <rect x="24" y="226" width="452" height="14" rx="3" fill="#795548" fillOpacity="0.32" stroke="#242321" strokeWidth="2" />

        {/* === SPEAKER PODIUM (left-center front of stage) === */}
        <g transform="translate(132, 160)">
          <rect x="4" y="8" width="34" height="46" rx="4" fill="#FFFDF9" stroke="#242321" strokeWidth="2.1" />
          <polygon points="0,8 42,8 38,0 4,0" fill="#D6B36A" fillOpacity="0.7" stroke="#242321" strokeWidth="2" strokeLinejoin="round" />
          {/* Tiny mic on podium */}
          <path d="M22 2 C24 -8 18 -14 14 -14" stroke="#242321" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="13" cy="-14" r="3" fill="#242321" />
        </g>

        {/* === SAURABH (LEAD) ON STAGE — GESTURING & TEACHING === */}
        <g transform="translate(68, 92)" className="animate-dev-breathe">
          {/* Legs */}
          <line x1="28" y1="98" x2="24" y2="122" stroke="#242321" strokeWidth="6" strokeLinecap="round" />
          <line x1="42" y1="98" x2="46" y2="122" stroke="#242321" strokeWidth="6" strokeLinecap="round" />
          {/* Shoes */}
          <ellipse cx="22" cy="123" rx="7" ry="3.5" fill="#242321" />
          <ellipse cx="48" cy="123" rx="7" ry="3.5" fill="#242321" />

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

          {/* Animated gesturing arm pointing toward the board */}
          <g className="lead-arm">
            <path d="M52 60 L98 34" stroke="#A65E4F" strokeWidth="10" strokeLinecap="round" />
            <path d="M52 60 L98 34" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
            {/* Hand + presenter clicker */}
            <circle cx="101" cy="32" r="5" fill="#F0D2B6" stroke="#242321" strokeWidth="1.9" />
            <line x1="103" y1="31" x2="112" y2="25" stroke="#242321" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Left arm holding handheld mic */}
          <path d="M18 62 L6 48" stroke="#A65E4F" strokeWidth="9" strokeLinecap="round" />
          <path d="M18 62 L6 48" stroke="#242321" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="4" cy="46" r="4.5" fill="#F0D2B6" stroke="#242321" strokeWidth="1.8" />
          <rect x="0" y="34" width="6" height="10" rx="2" fill="#242321" />
          <circle cx="3" cy="32" r="4" fill="#45413D" stroke="#242321" strokeWidth="1.6" />

          {/* Head (gentle bob + glasses + blinking eyes!) */}
          <g className="animate-dev-head">
            <circle cx="35" cy="24" r="19" fill="#F0D2B6" stroke="#242321" strokeWidth="2.4" />
            {/* Hair */}
            <path
              d="M16 21 C16 2 53 1 54 22 C44 12 26 12 16 21 Z"
              fill="#242321"
            />
            {/* Signature glasses */}
            <rect x="21" y="19" width="11" height="8" rx="3" fill="#FFFDF9" fillOpacity="0.45" stroke="#242321" strokeWidth="1.8" />
            <rect x="38" y="19" width="11" height="8" rx="3" fill="#FFFDF9" fillOpacity="0.45" stroke="#242321" strokeWidth="1.8" />
            <line x1="32" y1="23" x2="38" y2="23" stroke="#242321" strokeWidth="1.8" />
            {/* Blinking eyes */}
            <g className="animate-eye-blink">
              <circle cx="26.5" cy="23" r="1.9" fill="#242321" />
              <circle cx="43.5" cy="23" r="1.9" fill="#242321" />
            </g>
            {/* Friendly confident smile */}
            <path d="M29 33 Q35 38 41 33" stroke="#242321" strokeWidth="2" strokeLinecap="round" fill="none" />
          </g>
        </g>

        {/* Animated soundwaves radiating from speaker's mic */}
        <g transform="translate(86, 124)">
          <path d="M12 -10 Q20 0 12 10" stroke="#A65E4F" strokeWidth="2.2" strokeLinecap="round" fill="none" className="lead-wave-1" />
          <path d="M19 -15 Q30 0 19 15" stroke="#D6B36A" strokeWidth="2" strokeLinecap="round" fill="none" className="lead-wave-2" />
        </g>

        {/* === FLOATING IDEA / CODE / BUILDER SPARKS === */}
        <g className="lead-float-1">
          <circle cx="446" cy="54" r="18" fill="#FFFDF9" stroke="#242321" strokeWidth="2" />
          {/* Tiny lightbulb */}
          <circle cx="446" cy="51" r="6.5" fill="#D6B36A" stroke="#242321" strokeWidth="1.6" />
          <rect x="443" y="57" width="6" height="4" rx="1" fill="#45413D" />
          <path d="M446 40 V42 M435 51 H437 M455 51 H457" stroke="#A65E4F" strokeWidth="1.8" strokeLinecap="round" />
        </g>

        <g className="lead-float-2">
          <rect x="44" y="42" width="44" height="24" rx="10" fill="#FFFDF9" stroke="#242321" strokeWidth="1.9" />
        </g>

        <g className="lead-float-3">
          <rect x="434" y="138" width="46" height="22" rx="11" fill="#89947D" fillOpacity="0.45" stroke="#242321" strokeWidth="1.8" />
        </g>

        {/* === BACK-ROW AUDIENCE SILHOUETTES (adds real hall depth!) === */}
        {[92, 162, 232, 302, 372].map((ax, i) => (
          <g key={`back-${i}`} transform={`translate(${ax}, 244)`} opacity="0.58">
            <circle cx="18" cy="14" r="11" fill="#D6B36A" stroke="#242321" strokeWidth="1.8" />
            <path d="M4 36 C6 25 11 22 18 22 C25 22 30 25 32 36 Z" fill={i % 2 === 0 ? '#89947D' : '#795548'} stroke="#242321" strokeWidth="1.7" />
          </g>
        ))}

        {/* === FRONT-ROW ENGAGED STUDENTS (one raising hand to ask a question!) === */}
        {[
          { x: 58, color: '#89947D', hair: '#242321', cls: 'lead-nod-1' },
          { x: 146, color: '#D6B36A', hair: '#795548', cls: 'lead-nod-2', raiseHand: true },
          { x: 242, color: '#A65E4F', hair: '#242321', cls: 'lead-nod-3' },
          { x: 334, color: '#89947D', hair: '#795548', cls: 'lead-nod-1' },
          { x: 408, color: '#D6B36A', hair: '#242321', cls: 'lead-nod-2' },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x}, 256)`} className={p.cls}>
            {p.raiseHand && (
              <g className="lead-hand-raise">
                <path d="M38 30 L48 -2" stroke={p.color} strokeWidth="7" strokeLinecap="round" />
                <path d="M38 30 L48 -2" stroke="#242321" strokeWidth="1.9" strokeLinecap="round" />
                <circle cx="49" cy="-4" r="4" fill="#F0D2B6" stroke="#242321" strokeWidth="1.6" />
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
            {/* Tiny laptop / notebook */}
            <rect x="9" y="40" width="26" height="14" rx="3" fill="#FFFDF9" stroke="#242321" strokeWidth="1.7" />
          </g>
        ))}

        {/* Floor line */}
        <path d="M18 310 H482" stroke="#242321" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      </g>

      {/* === CRISP HAND-LETTERED & MONO LABELS (outside wobble filter for razor readability) === */}
      <text x="234" y="64" textAnchor="middle" fill="#FFFDF9" fontFamily="JetBrains Mono, monospace" fontSize="6.8" fontWeight="700" letterSpacing="0.08em">
        AWS SBG LEAD
      </text>
      <text x="300" y="96" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
        CLOUD
      </text>
      <text x="216" y="99" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">
        EC2
      </text>
      <text x="385" y="99" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">
        AI/ML
      </text>
      <text x="300" y="138" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fontWeight="700">
        BUILDERS
      </text>
      <text x="66" y="58" textAnchor="middle" fill="#A65E4F" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
        &lt;/&gt;
      </text>
      <text x="457" y="152" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
        350+
      </text>
      <text x="153" y="191" textAnchor="middle" fill="#795548" fontFamily="JetBrains Mono, monospace" fontSize="6.2" fontWeight="700">
        SBG
      </text>
      <text x="250" y="330" textAnchor="middle" fill="#795548" fontFamily="Caveat, cursive" fontSize="18" fontWeight="700">
        Leading, teaching &amp; building together · RMDSTIC AWS SBG
      </text>
    </svg>
  );
}
