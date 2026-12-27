export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[680px] select-none">
      {/* Subtle organic backdrop halo — adapts cleanly in Light & Dark mode */}
      <div
        className="pointer-events-none absolute inset-6 rounded-[46%_54%_52%_48%/48%_44%_56%_52%] bg-linen/90 border border-ink/15"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 560 480"
        fill="none"
        className="relative w-full h-auto overflow-visible"
        role="img"
        aria-label="Animated hand-drawn illustration of Saurabh typing at his desk surrounded by AI, Python, database, and cloud doodles"
      >
        {/* Slow rotating orbital ring around the whole studio */}
        <circle
          cx="280"
          cy="240"
          r="212"
          stroke="rgb(var(--c-ink))"
          strokeWidth="1.4"
          strokeOpacity="0.18"
          strokeDasharray="6 10"
          className="animate-spin-slow"
        />

        {/* Ambient rising code symbols */}
        <text
          x="338"
          y="270"
          fill="rgb(var(--c-terracotta))"
          fontFamily="JetBrains Mono, monospace"
          fontSize="13"
          fontWeight="600"
          className="animate-code-rise-1"
        >
          {'</>'}
        </text>
        <text
          x="372"
          y="258"
          fill="rgb(var(--c-mustard))"
          fontFamily="JetBrains Mono, monospace"
          fontSize="12"
          fontWeight="600"
          className="animate-code-rise-2"
        >
          01
        </text>
        <text
          x="298"
          y="256"
          fill="rgb(var(--c-sage))"
          fontFamily="JetBrains Mono, monospace"
          fontSize="14"
          fontWeight="600"
          className="animate-code-rise-3"
        >
          λ
        </text>

        <g filter="url(#ink-wobble)">
          {/* === PROPERLY POSITIONED FLOATING DOODLES (outer translate, inner animation!) === */}

          {/* Cloud doodle — top right */}
          <g transform="translate(396, 44)">
            <g className="animate-gentle-bob">
              <path
                d="M22 42 C10 42 5 33 10 25 C12 16 22 14 29 19 C34 8 52 7 60 17 C72 15 82 24 79 34 C82 40 76 42 68 42 Z"
                fill="rgb(var(--c-paper))"
                stroke="rgb(var(--c-ink))"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M36 33 L44 25 L52 33" stroke="rgb(var(--c-sage))" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="44" y1="25" x2="44" y2="38" stroke="rgb(var(--c-sage))" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          </g>

          {/* Database cylinder — top left */}
          <g transform="translate(52, 66)">
            <g className="animate-sketch-float">
              <path
                d="M12 16 C12 10 56 10 56 16 L56 46 C56 52 12 52 12 46 Z"
                fill="rgb(var(--c-paper))"
                stroke="rgb(var(--c-ink))"
                strokeWidth="2.3"
              />
              <ellipse cx="34" cy="16" rx="22" ry="6.5" fill="#D6B36A" stroke="rgb(var(--c-ink))" strokeWidth="2.2" />
              <path d="M12 27 C12 33 56 33 56 27" stroke="rgb(var(--c-ink))" strokeWidth="1.9" />
              <path d="M12 37 C12 43 56 43 56 37" stroke="rgb(var(--c-ink))" strokeWidth="1.9" />
            </g>
          </g>

          {/* Neural net mini-doodle — middle left */}
          <g transform="translate(22, 198)">
            <g className="animate-gentle-bob">
              <line x1="16" y1="16" x2="54" y2="28" stroke="rgb(var(--c-ink))" strokeWidth="1.9" className="animate-draw-dash" />
              <line x1="16" y1="48" x2="54" y2="28" stroke="rgb(var(--c-ink))" strokeWidth="1.9" className="animate-draw-dash" />
              <line x1="16" y1="16" x2="54" y2="56" stroke="rgb(var(--c-ink))" strokeWidth="1.9" className="animate-draw-dash" />
              <line x1="16" y1="48" x2="54" y2="56" stroke="rgb(var(--c-ink))" strokeWidth="1.9" className="animate-draw-dash" />
              <circle cx="16" cy="16" r="8" fill="#A65E4F" stroke="rgb(var(--c-ink))" strokeWidth="2.1" />
              <circle cx="16" cy="48" r="8" fill="#89947D" stroke="rgb(var(--c-ink))" strokeWidth="2.1" />
              <circle cx="54" cy="28" r="8.5" fill="#D6B36A" stroke="rgb(var(--c-ink))" strokeWidth="2.1" />
              <circle cx="54" cy="56" r="8" fill="rgb(var(--c-paper))" stroke="rgb(var(--c-ink))" strokeWidth="2.1" />
            </g>
          </g>

          {/* Python code tag — middle right */}
          <g transform="translate(426, 152)">
            <g className="animate-sketch-float">
              <rect
                x="4"
                y="4"
                width="86"
                height="48"
                rx="13"
                fill="rgb(var(--c-paper))"
                stroke="rgb(var(--c-ink))"
                strokeWidth="2.4"
                transform="rotate(6 47 28)"
              />
              <text
                x="18"
                y="34"
                fill="rgb(var(--c-ink))"
                fontFamily="JetBrains Mono, monospace"
                fontSize="15"
                fontWeight="700"
                transform="rotate(6 47 28)"
              >
                {'{ py }'}
              </text>
            </g>
          </g>

          {/* Twinkling sparkles */}
          <path className="animate-twinkle" d="M168 62 L172 72 L182 76 L172 80 L168 90 L164 80 L154 76 L164 72 Z" fill="#D6B36A" stroke="rgb(var(--c-ink))" strokeWidth="1.6" />
          <path className="animate-twinkle" style={{ animationDelay: '1.1s' }} d="M352 104 L355 111 L362 114 L355 117 L352 124 L349 117 L342 114 L349 111 Z" fill="#A65E4F" stroke="rgb(var(--c-ink))" strokeWidth="1.4" />
          <circle cx="122" cy="148" r="4.5" fill="#89947D" stroke="rgb(var(--c-ink))" strokeWidth="1.5" />
          <circle cx="424" cy="110" r="3.5" fill="rgb(var(--c-ink))" />

          {/* Gently swinging sticky note */}
          <g transform="translate(114, 168)">
            <g className="animate-note-swing">
              <rect width="58" height="58" rx="4" fill="#D6B36A" stroke="rgb(var(--c-ink))" strokeWidth="2.1" />
              <line x1="10" y1="18" x2="46" y2="18" stroke="#242321" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="10" y1="29" x2="38" y2="29" stroke="#242321" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="10" y1="40" x2="42" y2="40" stroke="#242321" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          </g>

          {/* === LIVING ANIMATED CHARACTER: Saurabh typing away! === */}
          {/* Chair back */}
          <path
            d="M196 250 C196 226 232 222 256 226 L262 340 L196 340 Z"
            fill="#89947D"
            stroke="rgb(var(--c-ink))"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />

          {/* Breathing torso */}
          <g className="animate-dev-breathe">
            <path
              d="M210 342 C212 280 230 250 278 248 C322 246 344 276 348 342 Z"
              fill="#A65E4F"
              stroke="rgb(var(--c-ink))"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M250 250 C266 266 290 266 306 250"
              fill="#FFFDF9"
              stroke="rgb(var(--c-ink))"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M226 286 C234 316 252 332 284 334"
              stroke="rgb(var(--c-ink))"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </g>

          {/* Bobbing Head + Hair + Blinking Eyes */}
          <g className="animate-dev-head">
            {/* Neck */}
            <rect x="266" y="220" width="26" height="32" rx="8" fill="#E8C7A8" stroke="rgb(var(--c-ink))" strokeWidth="2.5" />
            {/* Ear */}
            <circle cx="235" cy="184" r="10" fill="#E8C7A8" stroke="rgb(var(--c-ink))" strokeWidth="2.4" />
            {/* Head */}
            <path
              d="M236 164 C236 122 272 108 302 122 C330 134 332 174 322 204 C312 228 282 234 260 226 C242 218 236 196 236 164 Z"
              fill="#F0D2B6"
              stroke="rgb(var(--c-ink))"
              strokeWidth="2.7"
              strokeLinejoin="round"
            />
            {/* Expressive hair */}
            <path
              d="M228 168 C222 132 248 98 288 102 C312 96 336 112 334 140 C324 128 310 132 300 140 C286 128 264 132 252 146 C246 156 244 166 242 176 Z"
              fill="#1E1C1A"
              stroke="rgb(var(--c-ink))"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            {/* Glasses */}
            <circle cx="272" cy="178" r="13" fill="#FFFDF9" fillOpacity="0.45" stroke="#242321" strokeWidth="2.4" />
            <circle cx="308" cy="176" r="12.5" fill="#FFFDF9" fillOpacity="0.45" stroke="#242321" strokeWidth="2.4" />
            <path d="M285 177 L295.5 176.5" stroke="#242321" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M244 176 L259 178" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
            {/* Blinking eyes */}
            <g className="animate-eye-blink">
              <circle cx="274" cy="178" r="2.9" fill="#242321" />
              <circle cx="309" cy="176" r="2.9" fill="#242321" />
            </g>
            {/* Eyebrows */}
            <path d="M262 161 C268 156 276 156 282 160" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M298 159 C304 154 312 155 317 159" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
            {/* Warm blush */}
            <ellipse cx="262" cy="194" rx="7" ry="4" fill="#A65E4F" opacity="0.28" />
            <ellipse cx="316" cy="192" rx="6" ry="3.5" fill="#A65E4F" opacity="0.28" />
            {/* Cheerful smile */}
            <path d="M278 202 C286 211 298 209 304 200" stroke="#242321" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Soft screen glow reflecting up on character while coding */}
          <ellipse cx="310" cy="272" rx="58" ry="26" fill="#D6B36A" className="animate-screen-pulse" />

          {/* Actively typing hands! */}
          <g className="animate-hand-left">
            <ellipse cx="278" cy="336" rx="14" ry="9" fill="#F0D2B6" stroke="#242321" strokeWidth="2.4" />
          </g>
          <g className="animate-hand-right">
            <ellipse cx="312" cy="336" rx="14" ry="9" fill="#F0D2B6" stroke="#242321" strokeWidth="2.4" />
          </g>

          {/* Laptop angled toward character */}
          <g transform="translate(278, 286)">
            <path
              d="M20 0 L122 -6 C128 -6 132 -1 130 5 L114 60 L2 60 L14 6 C15 2 17 0 20 0 Z"
              fill="#FFFDF9"
              stroke="rgb(var(--c-ink))"
              strokeWidth="2.7"
              strokeLinejoin="round"
            />
            <circle cx="70" cy="27" r="10.5" fill="#89947D" stroke="#242321" strokeWidth="2" />
            <path d="M66 27 L70 31 L76 23" stroke="#FFFDF9" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d="M-34 56 L114 56 L124 64 L-38 64 Z"
              fill="#795548"
              stroke="rgb(var(--c-ink))"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>

          {/* Desk surface */}
          <path
            d="M44 344 C190 338 358 340 516 346 L516 364 C358 358 190 356 44 362 Z"
            fill="#D6B36A"
            stroke="rgb(var(--c-ink))"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="M84 362 L76 440" stroke="rgb(var(--c-ink))" strokeWidth="6" strokeLinecap="round" />
          <path d="M476 363 L484 440" stroke="rgb(var(--c-ink))" strokeWidth="6" strokeLinecap="round" />
          <path d="M84 362 L76 440" stroke="#795548" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M476 363 L484 440" stroke="#795548" strokeWidth="2.8" strokeLinecap="round" />

          {/* Stacked books */}
          <g transform="translate(86, 294)">
            <rect x="0" y="30" width="96" height="20" rx="5" fill="#89947D" stroke="rgb(var(--c-ink))" strokeWidth="2.4" />
            <rect x="10" y="12" width="84" height="19" rx="5" fill="#FFFDF9" stroke="rgb(var(--c-ink))" strokeWidth="2.4" />
            <line x1="22" y1="21.5" x2="72" y2="21.5" stroke="#A65E4F" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Steaming chai mug */}
          <g transform="translate(422, 296)">
            <path d="M36 16 C48 14 48 34 36 32" stroke="rgb(var(--c-ink))" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <rect x="0" y="8" width="36" height="40" rx="6" fill="#FFFDF9" stroke="rgb(var(--c-ink))" strokeWidth="2.4" />
            <rect x="6" y="20" width="24" height="14" rx="3" fill="#A65E4F" opacity="0.88" />
            <path className="animate-steam" d="M12 -2 C8 -10 16 -14 12 -22" stroke="rgb(var(--c-charcoal))" strokeWidth="2" strokeLinecap="round" />
            <path className="animate-steam-delay" d="M24 -4 C20 -12 28 -16 24 -24" stroke="rgb(var(--c-charcoal))" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Gently swaying potted sage plant */}
          <g transform="translate(466, 250)">
            <g className="animate-plant-sway">
              <path d="M12 62 C6 40 -4 26 6 12 C18 22 18 42 16 62" fill="#89947D" stroke="rgb(var(--c-ink))" strokeWidth="2.1" />
              <path d="M22 62 C26 36 36 18 48 10 C42 28 36 46 28 62" fill="#89947D" stroke="rgb(var(--c-ink))" strokeWidth="2.1" />
              <path d="M18 60 C18 32 22 14 26 4 C28 22 26 42 24 60" fill="#A65E4F" opacity="0.55" stroke="rgb(var(--c-ink))" strokeWidth="1.9" />
            </g>
            <path d="M4 60 L38 60 L33 94 L9 94 Z" fill="#A65E4F" stroke="rgb(var(--c-ink))" strokeWidth="2.4" strokeLinejoin="round" />
            <rect x="1" y="54" width="40" height="8" rx="3" fill="#795548" stroke="rgb(var(--c-ink))" strokeWidth="2.2" />
          </g>

          <path d="M174 196 C198 190 212 192 224 188" stroke="rgb(var(--c-ink))" strokeWidth="1.9" strokeLinecap="round" className="animate-draw-dash" />
        </g>

        {/* Crisp handwritten annotations — theme-aware colors! */}
        <text x="116" y="54" fill="rgb(var(--c-brown))" fontFamily="Caveat, cursive" fontSize="22" fontWeight="600" transform="rotate(-7 116 54)">
          keep iterating!
        </text>
        <text x="394" y="132" fill="rgb(var(--c-terracotta))" fontFamily="Caveat, cursive" fontSize="20" fontWeight="600" transform="rotate(6 394 132)">
          learn → ship → repeat
        </text>
        <text x="72" y="424" fill="rgb(var(--c-charcoal))" fontFamily="Caveat, cursive" fontSize="20" fontWeight="600" transform="rotate(-3 72 424)">
          black coffee + laptop = crazyyy stuff
        </text>
      </svg>
    </div>
  );
}
