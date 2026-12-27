export function JourneyDoodle({ id }) {
  const palette = {
    foundations: '#D6B36A',
    'web-dev': '#89947D',
    backend: '#795548',
    ml: '#A65E4F',
    'ai-agents': '#D6B36A',
    'cloud-leadership': '#89947D',
  };
  const fill = palette[id] || '#D6B36A';

  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11 shrink-0" aria-hidden="true">
      <circle cx="24" cy="24" r="20" fill={fill} fillOpacity="0.38" stroke="#242321" strokeWidth="2.1" />
      {id === 'foundations' && (
        <path d="M18 17 L11 24 L18 31 M30 17 L37 24 L30 31 M26 14 L22 34" stroke="#242321" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {id === 'web-dev' && (
        <>
          <rect x="12" y="15" width="24" height="18" rx="3" fill="#FFFDF9" stroke="#242321" strokeWidth="2" />
          <line x1="12" y1="21" x2="36" y2="21" stroke="#242321" strokeWidth="1.8" />
          <circle cx="16.5" cy="18" r="1.2" fill="#A65E4F" />
          <circle cx="20.5" cy="18" r="1.2" fill="#D6B36A" />
        </>
      )}
      {id === 'backend' && (
        <>
          <ellipse cx="24" cy="17" rx="10" ry="4" fill="#FFFDF9" stroke="#242321" strokeWidth="2" />
          <path d="M14 17 V31 C14 33.5 34 33.5 34 31 V17" stroke="#242321" strokeWidth="2" />
          <path d="M14 24 C14 26.5 34 26.5 34 24" stroke="#242321" strokeWidth="1.8" />
        </>
      )}
      {id === 'ml' && (
        <>
          <path d="M12 34 V14 M12 34 H36" stroke="#242321" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="19" cy="27" r="2.6" fill="#A65E4F" stroke="#242321" strokeWidth="1.6" />
          <circle cx="25" cy="21" r="2.6" fill="#D6B36A" stroke="#242321" strokeWidth="1.6" />
          <circle cx="32" cy="17" r="2.6" fill="#89947D" stroke="#242321" strokeWidth="1.6" />
          <path d="M16 30 L34 15" stroke="#242321" strokeWidth="1.6" strokeDasharray="3 3" />
        </>
      )}
      {id === 'ai-agents' && (
        <path
          d="M24 10 L27 20 L37 23 L27 26 L24 36 L21 26 L11 23 L21 20 Z"
          fill="#FFFDF9"
          stroke="#242321"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {id === 'cloud-leadership' && (
        <path
          d="M16 30 C11 30 9 25 12 22 C13 17 19 16 22 19 C25 13 33 13 36 19 C40 19 41 25 38 28 C37 30 34 30 31 30 Z"
          fill="#FFFDF9"
          stroke="#242321"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
