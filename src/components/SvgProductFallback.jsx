export default function SvgProductFallback({ type }) {
  if (type === 'drafter') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '78%', height: '78%' }}>
        <g stroke="rgba(255,255,255,0.75)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="44" y="42" width="232" height="176" rx="10" stroke="rgba(255,255,255,0.12)" fill="rgba(255,255,255,0.03)" />
          <line x1="72" y1="68" x2="180" y2="152" strokeWidth="4" />
          <line x1="180" y1="152" x2="244" y2="96" strokeWidth="4" />
          <circle cx="180" cy="152" r="14" fill="#1b1b1e" stroke="#a3b18a" strokeWidth="3" />
          <path d="M90 184 L230 184 M110 184 L110 194 M140 184 L140 194 M170 184 L170 194 M200 184 L200 194" stroke="rgba(255,255,255,0.45)" />
          <rect x="60" y="54" width="26" height="26" rx="4" fill="#2b2d32" />
        </g>
      </svg>
    );
  }

  if (type === 'racket') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '78%', height: '78%' }}>
        <g stroke="rgba(255,255,255,0.8)" strokeWidth="3" fill="none">
          <ellipse cx="130" cy="98" rx="46" ry="60" transform="rotate(-24 130 98)" fill="rgba(255,255,255,0.04)" />
          <line x1="154" y1="152" x2="196" y2="222" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="195" cy="98" rx="46" ry="60" transform="rotate(24 195 98)" stroke="rgba(163, 177, 138, 0.85)" fill="rgba(163, 177, 138, 0.05)" />
          <line x1="171" y1="152" x2="128" y2="222" stroke="rgba(163, 177, 138, 0.85)" strokeWidth="5" strokeLinecap="round" />
          <path d="M105 72 L152 122 M116 62 L162 110 M102 92 L138 130" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
        </g>
      </svg>
    );
  }

  if (type === 'camera') {
    return (
      <svg viewBox="0 0 320 260" style={{ width: '78%', height: '78%' }}>
        <g fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2.5">
          <rect x="64" y="76" width="192" height="122" rx="14" fill="#18191d" />
          <path d="M110 76 L124 56 L174 56 L186 76" fill="#18191d" />
          <circle cx="164" cy="138" r="42" fill="#111215" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
          <circle cx="164" cy="138" r="26" fill="#1e222a" stroke="#60a5fa" strokeOpacity="0.45" strokeWidth="2" />
          <circle cx="164" cy="138" r="10" fill="#0d0e11" />
          <circle cx="222" cy="96" r="4" fill="#f59e0b" stroke="none" />
          <rect x="206" y="64" width="26" height="12" rx="3" fill="#2a2d34" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 260" style={{ width: '78%', height: '78%' }}>
      <g fill="none" stroke="rgba(255,255,255,0.72)" strokeWidth="2.2">
        <rect x="74" y="48" width="144" height="170" rx="8" fill="rgba(255,255,255,0.05)" />
        <rect x="92" y="38" width="144" height="170" rx="8" fill="#23201d" />
        <line x1="114" y1="78" x2="212" y2="78" stroke="#e9c46a" strokeWidth="3" />
        <line x1="114" y1="102" x2="202" y2="102" stroke="rgba(255,255,255,0.38)" />
        <line x1="114" y1="122" x2="188" y2="122" stroke="rgba(255,255,255,0.38)" />
        <line x1="114" y1="142" x2="206" y2="142" stroke="rgba(255,255,255,0.25)" />
        <line x1="114" y1="162" x2="176" y2="162" stroke="rgba(255,255,255,0.25)" />
      </g>
    </svg>
  );
}
