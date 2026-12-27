export function LeadershipIllustration() {
  return (
    <svg
      viewBox="0 0 460 320"
      fill="none"
      className="w-full h-auto overflow-visible"
      role="img"
      aria-label="Hand-drawn illustration of AWS Student Builder Group community meetup and cloud workshop"
    >
      <g filter="url(#ink-wobble)">
        {/* Whiteboard / Chalkboard */}
        <rect x="130" y="28" width="214" height="122" rx="10" fill="#FFFDF9" stroke="#242321" strokeWidth="2.5" />
        <rect x="142" y="40" width="190" height="98" rx="5" fill="#F1ECE2" stroke="#242321" strokeWidth="1.6" />
        {/* Cloud drawn on board */}
        <path
          d="M198 98 C184 98 180 86 186 78 C189 68 201 66 208 72 C214 58 234 57 244 70 C258 68 268 79 264 90 C267 96 260 98 252 98 Z"
          fill="#D6B36A"
          fillOpacity="0.65"
          stroke="#242321"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Speaker standing left of board */}
        <g transform="translate(68, 92)">
          <circle cx="30" cy="24" r="18" fill="#F0D2B6" stroke="#242321" strokeWidth="2.3" />
          <path d="M12 22 C12 4 46 2 48 22 C38 14 22 14 12 22 Z" fill="#242321" />
          <circle cx="25" cy="25" r="2.2" fill="#242321" />
          <circle cx="37" cy="25" r="2.2" fill="#242321" />
          <path d="M26 32 Q31 36 36 32" stroke="#242321" strokeWidth="2" strokeLinecap="round" />
          {/* Arm pointing to board */}
          <path d="M46 58 L82 40" stroke="#A65E4F" strokeWidth="10" strokeLinecap="round" />
          <path d="M46 58 L82 40" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" />
          {/* Body */}
          <path d="M8 94 C10 52 20 42 30 42 C42 42 50 52 54 94 Z" fill="#A65E4F" stroke="#242321" strokeWidth="2.4" />
        </g>

        {/* Three collaborating students in front */}
        {[
          { x: 136, color: '#89947D', hair: '#242321' },
          { x: 242, color: '#D6B36A', hair: '#795548' },
          { x: 344, color: '#A65E4F', hair: '#242321' },
        ].map((person, i) => (
          <g key={i} transform={`translate(${person.x}, 202)`}>
            <circle cx="30" cy="22" r="17" fill="#F0D2B6" stroke="#242321" strokeWidth="2.3" />
            <path d="M13 20 C14 2 46 2 47 20 C38 12 22 12 13 20 Z" fill={person.hair} />
            <circle cx="24" cy="23" r="2" fill="#242321" />
            <circle cx="36" cy="23" r="2" fill="#242321" />
            <path d="M10 82 C12 46 20 39 30 39 C40 39 48 46 50 82 Z" fill={person.color} stroke="#242321" strokeWidth="2.3" />
            {/* Tiny laptop/notebook */}
            <rect x="14" y="64" width="32" height="20" rx="4" fill="#FFFDF9" stroke="#242321" strokeWidth="2" />
          </g>
        ))}

        {/* Speech / idea bubble above students */}
        <g transform="translate(362, 66)">
          <rect width="74" height="38" rx="14" fill="#FFFDF9" stroke="#242321" strokeWidth="2.1" />
          <path d="M16 38 L10 50 L28 38" fill="#FFFDF9" stroke="#242321" strokeWidth="2.1" strokeLinejoin="round" />
        </g>

        {/* Ground sketch line */}
        <path d="M24 286 H436" stroke="#242321" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />
      </g>

      <text x="236" y="122" textAnchor="middle" fill="#45413D" fontFamily="Caveat, cursive" fontSize="18" fontWeight="600">
        Getting Started w/ Cloud
      </text>
      <text x="399" y="90" textAnchor="middle" fill="#A65E4F" fontFamily="Caveat, cursive" fontSize="19" fontWeight="700">
        350+!
      </text>
      <text x="230" y="308" textAnchor="middle" fill="#795548" fontFamily="Caveat, cursive" fontSize="18" fontWeight="600">
        RMDSTIC · AWS Student Builder Group
      </text>
    </svg>
  );
}
