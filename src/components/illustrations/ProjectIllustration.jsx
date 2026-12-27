export function ProjectIllustration({ id }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-ink sketch-plate p-4">
      {id === 'meow' && (
        <svg viewBox="0 0 460 210" fill="none" className="w-full h-auto" role="img" aria-label="MEOW machine learning pipeline sketch">
          <g filter="url(#ink-wobble)">
            {/* Stage 1: Raw Data */}
            <rect x="14" y="64" width="76" height="80" rx="10" fill="#FFFDF9" stroke="#242321" strokeWidth="2.2" />
            <line x1="26" y1="88" x2="78" y2="88" stroke="#242321" strokeWidth="1.8" />
            <line x1="26" y1="104" x2="78" y2="104" stroke="#89947D" strokeWidth="1.8" />
            <line x1="26" y1="120" x2="66" y2="120" stroke="#A65E4F" strokeWidth="1.8" />
            {/* Arrow */}
            <path d="M94 104 H122" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" className="animate-draw-dash" />
            <path d="M115 98 L123 104 L115 110" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

            {/* Stage 2: 9 Model Grid */}
            <rect x="128" y="34" width="126" height="140" rx="14" fill="#D6B36A" fillOpacity="0.28" stroke="#242321" strokeWidth="2.2" />
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={144 + c * 34}
                  y={52 + r * 36}
                  width="26"
                  height="26"
                  rx="6"
                  fill={r === 2 ? '#A65E4F' : r === 1 ? '#89947D' : '#FFFDF9'}
                  stroke="#242321"
                  strokeWidth="1.9"
                />
              ))
            )}
            {/* Arrow */}
            <path d="M258 104 H286" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" className="animate-draw-dash" />
            <path d="M279 98 L287 104 L279 110" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

            {/* Stage 3: Voting / Stacking */}
            <rect x="292" y="54" width="76" height="44" rx="10" fill="#89947D" fillOpacity="0.55" stroke="#242321" strokeWidth="2.2" />
            <rect x="292" y="110" width="76" height="44" rx="10" fill="#A65E4F" fillOpacity="0.45" stroke="#242321" strokeWidth="2.2" />

            {/* Arrow to Gauge */}
            <path d="M372 104 H392" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
            {/* Stage 4: Score gauge */}
            <circle cx="422" cy="104" r="28" fill="#FFFDF9" stroke="#242321" strokeWidth="2.3" />
            <path d="M402 114 A22 22 0 1 1 440 94" stroke="#A65E4F" strokeWidth="4" strokeLinecap="round" />
          </g>
          <text x="52" y="166" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="16" fontWeight="600">EDA + Prep</text>
          <text x="191" y="194" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="16" fontWeight="600">9 algorithms · 5-fold CV</text>
          <text x="330" y="80" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600">VOTING</text>
          <text x="330" y="136" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600">STACK</text>
          <text x="422" y="108" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">91.35</text>
          <text x="422" y="148" textAnchor="middle" fill="#795548" fontFamily="Caveat, cursive" fontSize="13" fontWeight="600">ROC AUC*</text>
        </svg>
      )}

      {id === 'fraudshield' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="FraudShield transaction inspection sketch">
          <g filter="url(#ink-wobble)">
            {/* Transaction receipts */}
            <rect x="26" y="42" width="70" height="96" rx="8" fill="#FFFDF9" stroke="#242321" strokeWidth="2.1" transform="rotate(-6 61 90)" />
            <line x1="38" y1="68" x2="80" y2="64" stroke="#89947D" strokeWidth="2.4" />
            <line x1="40" y1="84" x2="74" y2="80" stroke="#242321" strokeWidth="1.6" />
            <rect x="122" y="38" width="74" height="102" rx="8" fill="#A65E4F" fillOpacity="0.28" stroke="#242321" strokeWidth="2.3" transform="rotate(3 159 89)" />
            <circle cx="159" cy="88" r="14" fill="#A65E4F" stroke="#242321" strokeWidth="2" />
            <line x1="159" y1="80" x2="159" y2="90" stroke="#FFFDF9" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="159" cy="96" r="1.6" fill="#FFFDF9" />
            {/* Magnifying glass */}
            <circle cx="240" cy="84" r="32" fill="#D6B36A" fillOpacity="0.3" stroke="#242321" strokeWidth="2.5" />
            <line x1="264" y1="108" x2="294" y2="140" stroke="#795548" strokeWidth="7" strokeLinecap="round" />
            <line x1="264" y1="108" x2="294" y2="140" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
            {/* Shield */}
            <path d="M332 48 L368 38 L404 48 L398 106 L368 128 L338 106 Z" fill="#89947D" fillOpacity="0.5" stroke="#242321" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M354 80 L365 92 L384 68" stroke="#242321" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x="210" y="170" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="18" fontWeight="600">
            inspect → classify → flag suspicious patterns
          </text>
        </svg>
      )}

      {id === 'marcus' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="Marcus lead generation agent sketch">
          <g filter="url(#ink-wobble)">
            {/* Friendly little robot */}
            <line x1="68" y1="36" x2="68" y2="54" stroke="#242321" strokeWidth="2.2" />
            <circle cx="68" cy="32" r="5" fill="#A65E4F" stroke="#242321" strokeWidth="1.9" />
            <rect x="38" y="54" width="60" height="48" rx="14" fill="#D6B36A" fillOpacity="0.65" stroke="#242321" strokeWidth="2.4" />
            <circle cx="56" cy="75" r="4.5" fill="#242321" />
            <circle cx="80" cy="75" r="4.5" fill="#242321" />
            <path d="M58 88 Q68 94 78 88" stroke="#242321" strokeWidth="2" strokeLinecap="round" />
            <rect x="46" y="106" width="44" height="34" rx="10" fill="#89947D" stroke="#242321" strokeWidth="2.2" />

            {/* Flow path */}
            <path d="M108 78 H148 M194 78 H234 M280 78 H320" stroke="#242321" strokeWidth="2" className="animate-draw-dash" />
            {/* Globe */}
            <circle cx="171" cy="78" r="22" fill="#FFFDF9" stroke="#242321" strokeWidth="2.2" />
            <ellipse cx="171" cy="78" rx="10" ry="22" stroke="#242321" strokeWidth="1.6" />
            <line x1="149" y1="78" x2="193" y2="78" stroke="#242321" strokeWidth="1.6" />
            {/* Pixel eye box */}
            <rect x="235" y="56" width="44" height="44" rx="10" fill="#FFFDF9" stroke="#242321" strokeWidth="2.2" />
            <circle cx="257" cy="78" r="8" fill="#A65E4F" stroke="#242321" strokeWidth="1.8" />
            {/* Envelope */}
            <rect x="322" y="58" width="66" height="42" rx="6" fill="#FFFDF9" stroke="#242321" strokeWidth="2.3" />
            <path d="M324 60 L355 82 L386 60" stroke="#242321" strokeWidth="2" strokeLinejoin="round" />
          </g>
          <text x="68" y="168" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="16" fontWeight="600">Marcus Agent</text>
          <text x="171" y="124" textAnchor="middle" fill="#45413D" fontFamily="JetBrains Mono, monospace" fontSize="9">DISCOVER</text>
          <text x="257" y="124" textAnchor="middle" fill="#45413D" fontFamily="JetBrains Mono, monospace" fontSize="9">PIXEL</text>
          <text x="355" y="124" textAnchor="middle" fill="#45413D" fontFamily="JetBrains Mono, monospace" fontSize="9">OUTREACH</text>
        </svg>
      )}

      {id === 'lucia' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="Lucia competitive intelligence corkboard sketch">
          <g filter="url(#ink-wobble)">
            {/* Evidence yarn strings */}
            <path d="M90 58 L206 96 L326 52" stroke="#A65E4F" strokeWidth="2.2" className="animate-draw-dash" />
            <path d="M90 58 L140 132 L286 130 L326 52" stroke="#795548" strokeWidth="1.8" className="animate-draw-dash" />
            {/* Pinned cards */}
            <rect x="44" y="34" width="90" height="52" rx="6" fill="#FFFDF9" stroke="#242321" strokeWidth="2.1" transform="rotate(-4 89 60)" />
            <rect x="282" y="28" width="90" height="52" rx="6" fill="#FFFDF9" stroke="#242321" strokeWidth="2.1" transform="rotate(5 327 54)" />
            <rect x="98" y="112" width="84" height="44" rx="6" fill="#D6B36A" fillOpacity="0.45" stroke="#242321" strokeWidth="2" />
            <rect x="242" y="110" width="84" height="44" rx="6" fill="#89947D" fillOpacity="0.45" stroke="#242321" strokeWidth="2" />
            {/* Center entity node */}
            <circle cx="206" cy="96" r="22" fill="#A65E4F" fillOpacity="0.75" stroke="#242321" strokeWidth="2.3" />
            {/* Pins */}
            <circle cx="89" cy="40" r="4" fill="#A65E4F" stroke="#242321" strokeWidth="1.4" />
            <circle cx="327" cy="34" r="4" fill="#A65E4F" stroke="#242321" strokeWidth="1.4" />
          </g>
          <text x="89" y="65" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="9">WEB</text>
          <text x="327" y="59" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="9">RIVALS</text>
          <text x="206" y="100" textAnchor="middle" fill="#FFFDF9" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="600">MATCH</text>
          <text x="140" y="138" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5">SIGNALS</text>
          <text x="284" y="136" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5">INSIGHTS</text>
        </svg>
      )}

      {id === 'gringotts' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="Gringotts secure notes vault API sketch">
          <g filter="url(#ink-wobble)">
            {/* JWT Key */}
            <circle cx="78" cy="92" r="22" fill="#D6B36A" stroke="#242321" strokeWidth="2.3" />
            <circle cx="78" cy="92" r="8" fill="#FFFDF9" stroke="#242321" strokeWidth="2" />
            <path d="M100 92 H158 M142 92 V106 M154 92 V102" stroke="#242321" strokeWidth="3.2" strokeLinecap="round" />

            {/* Vault door */}
            <rect x="174" y="34" width="122" height="122" rx="18" fill="#89947D" fillOpacity="0.55" stroke="#242321" strokeWidth="2.6" />
            <circle cx="235" cy="95" r="34" fill="#FFFDF9" stroke="#242321" strokeWidth="2.3" />
            <line x1="235" y1="67" x2="235" y2="123" stroke="#242321" strokeWidth="2.3" />
            <line x1="207" y1="95" x2="263" y2="95" stroke="#242321" strokeWidth="2.3" />
            <circle cx="235" cy="95" r="8" fill="#A65E4F" stroke="#242321" strokeWidth="2" />

            {/* DB shelf */}
            <rect x="322" y="52" width="70" height="86" rx="10" fill="#FFFDF9" stroke="#242321" strokeWidth="2.2" />
            <line x1="334" y1="78" x2="380" y2="78" stroke="#795548" strokeWidth="4" strokeLinecap="round" />
            <line x1="334" y1="100" x2="380" y2="100" stroke="#A65E4F" strokeWidth="4" strokeLinecap="round" />
            <line x1="334" y1="120" x2="380" y2="120" stroke="#89947D" strokeWidth="4" strokeLinecap="round" />
          </g>
          <text x="90" y="148" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="17" fontWeight="600">JWT token</text>
          <text x="235" y="176" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="16" fontWeight="600">FastAPI Auth Vault</text>
          <text x="357" y="156" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="16" fontWeight="600">PostgreSQL</text>
        </svg>
      )}

      {id === 'codeutil' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="CODEUTIL frontend and backend integration sketch">
          <g filter="url(#ink-wobble)">
            <rect x="44" y="48" width="122" height="90" rx="14" fill="#FFFDF9" stroke="#242321" strokeWidth="2.3" />
            <line x1="44" y1="74" x2="166" y2="74" stroke="#242321" strokeWidth="2" />
            <rect x="60" y="88" width="44" height="32" rx="6" fill="#D6B36A" fillOpacity="0.65" stroke="#242321" strokeWidth="1.8" />
            <path d="M174 82 C202 68 218 68 246 82" stroke="#A65E4F" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 4" />
            <path d="M246 106 C218 120 202 120 174 106" stroke="#89947D" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 4" />
            <rect x="254" y="48" width="122" height="90" rx="14" fill="#89947D" fillOpacity="0.4" stroke="#242321" strokeWidth="2.3" />
            <line x1="274" y1="78" x2="356" y2="78" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="274" y1="96" x2="338" y2="96" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="274" y1="114" x2="348" y2="114" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          <text x="105" y="162" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="17" fontWeight="600">UI Layer</text>
          <text x="315" y="162" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="17" fontWeight="600">REST API</text>
        </svg>
      )}

      {(id === 'knight-eyes' || id === 'kess') && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="Knight Eyes Security Services responsive website sketch">
          <g filter="url(#ink-wobble)">
            {/* Desktop frame */}
            <rect x="44" y="34" width="218" height="126" rx="12" fill="#FFFDF9" stroke="#242321" strokeWidth="2.3" />
            <line x1="44" y1="58" x2="262" y2="58" stroke="#242321" strokeWidth="2" />
            <circle cx="60" cy="46" r="3" fill="#A65E4F" />
            <circle cx="71" cy="46" r="3" fill="#D6B36A" />
            <circle cx="82" cy="46" r="3" fill="#89947D" />
            <rect x="64" y="74" width="106" height="62" rx="8" fill="#D6B36A" fillOpacity="0.38" stroke="#242321" strokeWidth="1.9" />
            <line x1="76" y1="92" x2="150" y2="92" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="76" y1="106" x2="132" y2="106" stroke="#795548" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="76" y="116" width="44" height="12" rx="6" fill="#A65E4F" stroke="#242321" strokeWidth="1.4" />
            <path d="M196 76 L220 68 L244 76 L240 112 L220 126 L200 112 Z" fill="#89947D" fillOpacity="0.6" stroke="#242321" strokeWidth="2" />
            <path d="M210 95 L218 103 L232 86" stroke="#242321" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            {/* Mobile frame */}
            <rect x="298" y="46" width="76" height="114" rx="14" fill="#FFFDF9" stroke="#242321" strokeWidth="2.3" />
            <rect x="312" y="64" width="48" height="28" rx="6" fill="#A65E4F" fillOpacity="0.38" stroke="#242321" strokeWidth="1.7" />
            <line x1="312" y1="108" x2="360" y2="108" stroke="#242321" strokeWidth="2" strokeLinecap="round" />
            <line x1="312" y1="122" x2="348" y2="122" stroke="#242321" strokeWidth="2" strokeLinecap="round" />
            <rect x="312" y="136" width="38" height="10" rx="5" fill="#89947D" fillOpacity="0.55" stroke="#242321" strokeWidth="1.2" />
          </g>
          <text x="210" y="180" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="16" fontWeight="600">
            Next.js · FastAPI · CAPTCHA · SEO / GEO / AEO
          </text>
        </svg>
      )}

      {id === 'arthirmus-studio' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="Arthirmus AI engineering studio platform sketch">
          <g filter="url(#ink-wobble)">
            {/* Main studio browser card */}
            <rect x="28" y="24" width="234" height="132" rx="14" fill="#FFFDF9" stroke="#242321" strokeWidth="2.3" />
            <line x1="28" y1="48" x2="262" y2="48" stroke="#242321" strokeWidth="2" />
            <circle cx="44" cy="36" r="3" fill="#A65E4F" />
            <circle cx="55" cy="36" r="3" fill="#D6B36A" />
            <circle cx="66" cy="36" r="3" fill="#89947D" />
            <rect x="82" y="30" width="110" height="12" rx="6" fill="#F1ECE2" stroke="#242321" strokeWidth="1.2" />

            {/* Hero title bar + stat blocks inside browser */}
            <rect x="44" y="62" width="118" height="14" rx="4" fill="#242321" />
            <rect x="44" y="82" width="150" height="7" rx="3.5" fill="#89947D" fillOpacity="0.65" />

            <rect x="44" y="102" width="60" height="40" rx="8" fill="#D6B36A" fillOpacity="0.45" stroke="#242321" strokeWidth="1.8" />
            <rect x="115" y="102" width="60" height="40" rx="8" fill="#A65E4F" fillOpacity="0.32" stroke="#242321" strokeWidth="1.8" />
            <rect x="186" y="102" width="60" height="40" rx="8" fill="#89947D" fillOpacity="0.42" stroke="#242321" strokeWidth="1.8" />

            {/* Dashed flow lines to 4 disciplines */}
            <path d="M268 58 H298 M268 88 H298 M268 118 H298 M268 140 H298" stroke="#242321" strokeWidth="1.9" className="animate-draw-dash" />

            {/* 4 studio discipline cards */}
            <rect x="304" y="36" width="88" height="26" rx="8" fill="#D6B36A" fillOpacity="0.55" stroke="#242321" strokeWidth="2" />
            <rect x="304" y="69" width="88" height="26" rx="8" fill="#89947D" fillOpacity="0.48" stroke="#242321" strokeWidth="2" />
            <rect x="304" y="102" width="88" height="26" rx="8" fill="#A65E4F" fillOpacity="0.38" stroke="#242321" strokeWidth="2" />
            <rect x="304" y="135" width="88" height="26" rx="8" fill="#FFFDF9" stroke="#242321" strokeWidth="2" />
          </g>

          <text x="137" y="39" textAnchor="middle" fill="#45413D" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">arthirmus.in</text>
          <text x="74" y="121" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">4</text>
          <text x="74" y="134" textAnchor="middle" fill="#45413D" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="600">FOUNDERS</text>
          <text x="145" y="121" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">34</text>
          <text x="145" y="134" textAnchor="middle" fill="#45413D" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="600">PROJECTS</text>
          <text x="216" y="121" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">5</text>
          <text x="216" y="134" textAnchor="middle" fill="#45413D" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="600">FLAGSHIP</text>

          <text x="348" y="53" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">AI APPS</text>
          <text x="348" y="86" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">DATA SYS</text>
          <text x="348" y="119" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">AUTOMATE</text>
          <text x="348" y="152" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">CUSTOM SW</text>

          <text x="210" y="180" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="16" fontWeight="600">
            AI engineering &amp; software studio · Discover → Evolve
          </text>
        </svg>
      )}

      {id === 'aws-sbg-website' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="AWS Student Builder Group chapter website sketch">
          <g filter="url(#ink-wobble)">
            {/* Connection spokes */}
            <path d="M210 88 L90 52 M210 88 L330 52 M210 88 L96 132 M210 88 L324 132" stroke="#242321" strokeWidth="2" className="animate-draw-dash" />

            {/* Central cloud badge */}
            <path d="M164 104 C150 104 142 94 146 82 C148 72 158 66 168 68 C174 52 192 44 210 48 C226 50 238 60 242 74 C254 74 264 82 264 92 C264 100 256 106 246 106 Z" fill="#D6B36A" fillOpacity="0.58" stroke="#242321" strokeWidth="2.4" strokeLinejoin="round" />

            {/* Outer community nodes */}
            <rect x="44" y="34" width="90" height="36" rx="10" fill="#FFFDF9" stroke="#242321" strokeWidth="2" />
            <rect x="286" y="34" width="90" height="36" rx="10" fill="#89947D" fillOpacity="0.48" stroke="#242321" strokeWidth="2" />
            <rect x="46" y="114" width="94" height="36" rx="10" fill="#A65E4F" fillOpacity="0.32" stroke="#242321" strokeWidth="2" />
            <rect x="280" y="114" width="94" height="36" rx="10" fill="#FFFDF9" stroke="#242321" strokeWidth="2" />
          </g>

          <text x="206" y="91" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">AWS SBG</text>
          <text x="89" y="56" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">EVENTS</text>
          <text x="331" y="56" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">350+ MEM</text>
          <text x="93" y="136" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">WORKSHOPS</text>
          <text x="327" y="136" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">RMDSTIC</text>

          <text x="210" y="176" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="17" fontWeight="600">
            student cloud community hub · Pune
          </text>
        </svg>
      )}

      {id === 'kushalai' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="KushalAI interactive frontend demo sketch">
          <g filter="url(#ink-wobble)">
            {/* Browser window */}
            <rect x="48" y="28" width="324" height="126" rx="14" fill="#FFFDF9" stroke="#242321" strokeWidth="2.3" />
            <line x1="48" y1="52" x2="372" y2="52" stroke="#242321" strokeWidth="2" />
            <circle cx="64" cy="40" r="3" fill="#A65E4F" />
            <circle cx="75" cy="40" r="3" fill="#D6B36A" />
            <circle cx="86" cy="40" r="3" fill="#89947D" />
            <rect x="104" y="34" width="144" height="12" rx="6" fill="#F1ECE2" stroke="#242321" strokeWidth="1.2" />

            {/* AI spark badge */}
            <circle cx="114" cy="102" r="28" fill="#D6B36A" fillOpacity="0.45" stroke="#242321" strokeWidth="2.2" />
            <path d="M114 82 L119 97 L134 102 L119 107 L114 122 L109 107 L94 102 L109 97 Z" fill="#A65E4F" stroke="#242321" strokeWidth="1.6" strokeLinejoin="round" />

            {/* UI prompt & card placeholders */}
            <rect x="160" y="72" width="186" height="22" rx="8" fill="#F1ECE2" stroke="#242321" strokeWidth="1.8" />
            <rect x="160" y="106" width="88" height="32" rx="8" fill="#89947D" fillOpacity="0.4" stroke="#242321" strokeWidth="1.8" />
            <rect x="258" y="106" width="88" height="32" rx="8" fill="#A65E4F" fillOpacity="0.3" stroke="#242321" strokeWidth="1.8" />
          </g>

          <text x="176" y="43" textAnchor="middle" fill="#45413D" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">kushalai.vercel.app</text>
          <text x="204" y="126" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">DEMO UI</text>
          <text x="302" y="126" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">VERCEL</text>
          <text x="210" y="177" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="16" fontWeight="600">
            demo frontend prototype · backend not built yet
          </text>
        </svg>
      )}

      {id === 'argus' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="ARGUS flood decision-support sketch">
          <g filter="url(#ink-wobble)">
            <path d="M26 126 Q70 104 114 126 T202 126 T290 126 T394 126" stroke="#242321" strokeWidth="2.4" fill="none" />
            <path d="M26 144 Q70 122 114 144 T202 144 T290 144 T394 144" stroke="#89947D" strokeWidth="2.4" fill="none" className="animate-draw-dash" />
            <rect x="130" y="34" width="160" height="72" rx="14" fill="#FFFDF9" stroke="#242321" strokeWidth="2.4" />
            <circle cx="176" cy="70" r="18" fill="#D6B36A" fillOpacity="0.6" stroke="#242321" strokeWidth="2.2" />
            <path d="M168 70 L175 77 L186 62" stroke="#242321" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="208" y1="62" x2="270" y2="62" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="208" y1="78" x2="254" y2="78" stroke="#A65E4F" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="342" cy="54" r="24" fill="#A65E4F" fillOpacity="0.25" stroke="#242321" strokeWidth="2.2" />
          </g>
          <text x="342" y="59" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="700">2nd</text>
          <text x="210" y="174" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="18" fontWeight="600">
            Hult Prize 2026 · flood signals → prioritized action
          </text>
        </svg>
      )}

      {id === 'ford-predictor' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="Ford Used-Car Price Predictor sketch">
          <g filter="url(#ink-wobble)">
            <path d="M48 118 L68 78 L142 74 L176 104 L188 118 Z" fill="#D6B36A" fillOpacity="0.55" stroke="#242321" strokeWidth="2.3" strokeLinejoin="round" />
            <circle cx="78" cy="120" r="14" fill="#FFFDF9" stroke="#242321" strokeWidth="2.5" />
            <circle cx="158" cy="120" r="14" fill="#FFFDF9" stroke="#242321" strokeWidth="2.5" />
            <path d="M204 96 H244" stroke="#242321" strokeWidth="2.2" className="animate-draw-dash" />
            <rect x="254" y="42" width="128" height="96" rx="14" fill="#FFFDF9" stroke="#242321" strokeWidth="2.3" />
            <path d="M276 116 L300 94 L322 102 L356 64" stroke="#A65E4F" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="356" cy="64" r="5" fill="#89947D" stroke="#242321" strokeWidth="1.8" />
          </g>
          <text x="318" y="160" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">R² 0.928 · MAE £877</text>
          <text x="118" y="160" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="17" fontWeight="600">200 trees · 17.8k cars</text>
        </svg>
      )}

      {id === 'pepper' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="P.E.P.P.E.R. human-in-the-loop UI sketch">
          <g filter="url(#ink-wobble)">
            <rect x="40" y="34" width="144" height="114" rx="14" fill="#FFFDF9" stroke="#242321" strokeWidth="2.3" />
            <circle cx="112" cy="78" r="22" fill="#F0D2B6" stroke="#242321" strokeWidth="2.1" />
            <line x1="72" y1="120" x2="152" y2="120" stroke="#89947D" strokeWidth="3" strokeLinecap="round" />
            <path d="M194 92 H234" stroke="#A65E4F" strokeWidth="2.4" className="animate-draw-dash" />
            <rect x="244" y="42" width="136" height="98" rx="14" fill="#89947D" fillOpacity="0.28" stroke="#242321" strokeWidth="2.3" />
            <path d="M290 92 L308 110 L340 72" stroke="#242321" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x="210" y="172" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="18" fontWeight="600">
            HackSutra 2026 · human-in-the-loop review
          </text>
        </svg>
      )}

      {id === 'hoop-forecast' && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="Hoop Forecast NBA prediction sketch">
          <g filter="url(#ink-wobble)">
            <circle cx="96" cy="92" r="42" fill="#A65E4F" fillOpacity="0.72" stroke="#242321" strokeWidth="2.5" />
            <path d="M54 92 H138 M96 50 V134 M68 62 Q96 92 68 122 M124 62 Q96 92 124 122" stroke="#242321" strokeWidth="2" fill="none" />
            <path d="M154 92 H200" stroke="#242321" strokeWidth="2.2" className="animate-draw-dash" />
            <rect x="214" y="38" width="166" height="106" rx="14" fill="#FFFDF9" stroke="#242321" strokeWidth="2.3" />
            <path d="M238 118 L272 98 L302 106 L334 74 L360 66" stroke="#A65E4F" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="360" cy="66" r="5" fill="#D6B36A" stroke="#242321" strokeWidth="1.9" />
          </g>
          <text x="297" y="168" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">33k+ rows · R² 0.74 · MAE 2.53</text>
        </svg>
      )}

      {(id === 'leave-api' || id === 'cinemetrics') && (
        <svg viewBox="0 0 420 190" fill="none" className="w-full h-auto" role="img" aria-label="Modular Python backend pipeline sketch">
          <g filter="url(#ink-wobble)">
            <rect x="34" y="54" width="96" height="74" rx="12" fill="#FFFDF9" stroke="#242321" strokeWidth="2.2" />
            <path d="M138 92 H164" stroke="#242321" strokeWidth="2.2" className="animate-draw-dash" />
            <rect x="172" y="54" width="96" height="74" rx="12" fill="#D6B36A" fillOpacity="0.45" stroke="#242321" strokeWidth="2.2" />
            <path d="M276 92 H302" stroke="#242321" strokeWidth="2.2" className="animate-draw-dash" />
            <rect x="310" y="54" width="84" height="74" rx="12" fill="#89947D" fillOpacity="0.45" stroke="#242321" strokeWidth="2.2" />
          </g>
          <text x="82" y="96" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
            {id === 'leave-api' ? 'ROUTES' : 'CLEAN'}
          </text>
          <text x="220" y="96" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
            {id === 'leave-api' ? 'ORM' : 'METRICS'}
          </text>
          <text x="352" y="96" textAnchor="middle" fill="#242321" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
            {id === 'leave-api' ? 'POSTGRES' : 'INSIGHTS'}
          </text>
          <text x="210" y="164" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="18" fontWeight="600">
            {id === 'leave-api' ? 'modular FastAPI CRUD + Swagger' : 'Pandas & NumPy statistical pipeline'}
          </text>
        </svg>
      )}
    </div>
  );
}
