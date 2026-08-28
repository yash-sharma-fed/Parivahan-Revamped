/**
 * Hero illustration. Transparent background by design, so it sits directly on the hero
 * gradient with no pasted-rectangle edge. Everything shares one ground line at y=300 and a
 * single warm light source, which is what stops a flat vector scene reading as clipart.
 * Colours come from the brand palette at low alpha so the headline keeps priority.
 */
export function StreetScene({ className }: { className?: string }) {
  return <svg viewBox="0 0 560 380" className={className} role="img" aria-label="An illustrated Indian street with a scooter, an auto-rickshaw, a car, and a district transport office at dusk">
    <defs>
      <radialGradient id="ss-sun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="#F0B457" stopOpacity="0.85" />
        <stop offset="28%" stopColor="#E8944A" stopOpacity="0.34" />
        <stop offset="65%" stopColor="#C2410C" stopOpacity="0.11" />
        <stop offset="100%" stopColor="#C2410C" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="ss-road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.17" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.03" />
      </linearGradient>
      {/* Fades the road into the gradient instead of ending on a hard rectangle edge */}
      <linearGradient id="ss-fade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#000" /><stop offset="12%" stopColor="#FFF" />
        <stop offset="88%" stopColor="#FFF" /><stop offset="100%" stopColor="#000" />
      </linearGradient>
      <mask id="ss-roadmask"><rect x="0" y="286" width="560" height="94" fill="url(#ss-fade)" /></mask>
      <linearGradient id="ss-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#BBD9F7" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#BBD9F7" stopOpacity="0.2" />
      </linearGradient>
    </defs>

    {/* Low sun behind the skyline, the scene's only light source */}
    <circle cx="410" cy="196" r="150" fill="url(#ss-sun)" />

    {/* District transport office */}
    <g>
      <rect x="46" y="132" width="150" height="168" rx="4" fill="#FFFFFF" opacity="0.12" />
      <rect x="46" y="132" width="150" height="20" rx="4" fill="#FFFFFF" opacity="0.20" />
      <rect x="60" y="118" width="122" height="16" rx="3" fill="#FFFFFF" opacity="0.22" />
      <rect x="116" y="86" width="5" height="34" fill="#FFFFFF" opacity="0.34" />
      <path d="M121 88 L152 96 L121 104 Z" fill="#E8A33D" opacity="0.9" />
      {[0, 1, 2].map((row) => [0, 1, 2, 3].map((col) => (
        <rect key={`${row}-${col}`} x={62 + col * 33} y={166 + row * 40} width="21" height="27" rx="2"
          fill="url(#ss-glass)" opacity={(row === 1 && col === 1) || (row === 0 && col === 3) ? 1 : 0.55} />
      )))}
      <rect x="104" y="266" width="34" height="34" rx="2" fill="#0B1220" opacity="0.32" />
      <rect x="104" y="266" width="34" height="4" rx="2" fill="#FFFFFF" opacity="0.18" />
    </g>

    {/* Trees, sized against the building not the vehicles */}
    {[{ x: 214, s: 1 }, { x: 250, s: 0.82 }].map(({ x, s }) => <g key={x}>
      <rect x={x + 10} y={300 - 62 * s} width="5" height={62 * s} fill="#FFFFFF" opacity="0.2" />
      <circle cx={x + 12} cy={300 - 74 * s} r={24 * s} fill="#2FA36B" opacity="0.38" />
      <circle cx={x - 1} cy={300 - 62 * s} r={16 * s} fill="#2FA36B" opacity="0.30" />
      <circle cx={x + 26} cy={300 - 64 * s} r={14 * s} fill="#2FA36B" opacity="0.26" />
    </g>)}

    {/* Road */}
    <g mask="url(#ss-roadmask)">
      <rect x="0" y="300" width="560" height="80" fill="url(#ss-road)" />
      <rect x="0" y="300" width="560" height="2" fill="#FFFFFF" opacity="0.3" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={20 + i * 82} y={342} width="44" height="4" rx="2" fill="#FFFFFF" opacity="0.4" />)}
    </g>

    {/* Car, furthest back on the ground line */}
    <g transform="translate(402, 244)">
      <ellipse cx="66" cy="58" rx="66" ry="6" fill="#0B1220" opacity="0.26" />
      <path d="M4 48 L14 24 Q19 13 42 12 L86 12 Q107 14 118 30 L132 41 L132 50 Q132 54 128 54 L8 54 Q4 54 4 50 Z" fill="#FFFFFF" opacity="0.9" />
      <path d="M30 22 L48 22 L48 38 L23 38 Z M56 22 L84 22 Q96 25 105 38 L56 38 Z" fill="#1668C8" opacity="0.42" />
      <circle cx="38" cy="54" r="12" fill="#0B1220" opacity="0.8" /><circle cx="38" cy="54" r="4.5" fill="#FFFFFF" opacity="0.65" />
      <circle cx="106" cy="54" r="12" fill="#0B1220" opacity="0.8" /><circle cx="106" cy="54" r="4.5" fill="#FFFFFF" opacity="0.65" />
    </g>

    {/* Auto-rickshaw, mid-ground */}
    <g transform="translate(268, 226)">
      <ellipse cx="52" cy="76" rx="50" ry="6" fill="#0B1220" opacity="0.26" />
      <path d="M16 66 L16 30 Q16 10 44 8 Q72 10 84 30 L94 66 Z" fill="#E8A33D" opacity="0.95" />
      <path d="M26 34 Q44 20 66 34 L70 48 L24 48 Z" fill="#0B1220" opacity="0.3" />
      <rect x="12" y="64" width="86" height="9" rx="4" fill="#0B1220" opacity="0.4" />
      <circle cx="30" cy="76" r="10" fill="#0B1220" opacity="0.8" /><circle cx="30" cy="76" r="4" fill="#FFFFFF" opacity="0.6" />
      <circle cx="80" cy="76" r="10" fill="#0B1220" opacity="0.8" /><circle cx="80" cy="76" r="4" fill="#FFFFFF" opacity="0.6" />
    </g>

    {/* Scooter and rider, the foreground subject */}
    <g transform="translate(104, 214)">
      <ellipse cx="62" cy="88" rx="62" ry="7" fill="#0B1220" opacity="0.3" />
      <circle cx="20" cy="76" r="15" fill="#0B1220" opacity="0.82" /><circle cx="20" cy="76" r="5.5" fill="#FFFFFF" opacity="0.62" />
      <circle cx="102" cy="76" r="15" fill="#0B1220" opacity="0.82" /><circle cx="102" cy="76" r="5.5" fill="#FFFFFF" opacity="0.62" />
      {/* Body and front apron */}
      <path d="M16 72 Q30 58 48 56 L74 56 Q84 56 90 62 L102 62 L102 72 Z" fill="#C2410C" />
      <path d="M86 60 Q98 44 96 30 L104 30 Q108 48 96 64 Z" fill="#C2410C" />
      <rect x="44" y="48" width="26" height="10" rx="4" fill="#8C3A17" />
      {/* Handlebar */}
      <path d="M97 30 L112 22" stroke="#E4EBF4" strokeWidth="5" strokeLinecap="round" />
      {/* Rider: torso, arm, head, helmet */}
      <path d="M46 54 Q48 30 58 26 L70 28 Q74 44 72 56 Z" fill="#F2F6FB" />
      <path d="M68 34 Q88 28 106 24" stroke="#F2F6FB" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M48 54 Q46 66 52 72 L62 70 Q58 60 60 54 Z" fill="#26456F" />
      <circle cx="60" cy="16" r="12" fill="#F2F6FB" />
      <path d="M48 15 A12 12 0 0 1 72 15 L72 18 L48 18 Z" fill="#0B4EA2" />
      <rect x="68" y="16" width="7" height="4" rx="2" fill="#0B4EA2" />
    </g>
  </svg>;
}
