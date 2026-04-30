/* Decorative figures: hero network, area icons, blockchain motifs */

const HeroFigure = () => {
  // Abstract Gauntlet-style motif: layered geometric orbits, polygonal "tokens"
  // suspended around a central form. No labels, no UI — pure visual symbol of
  // digital assets becoming structured / tokenized.
  const cx = 290,cy = 220;

  // tokens (polygons) at varying orbits
  const tokens = [
  { r: 70, ang: -32, sides: 6, size: 12, fill: '#0a2a72', stroke: '#0a2a72', dur: 28 },
  { r: 110, ang: 46, sides: 4, size: 10, fill: '#fff', stroke: '#0a2a72', dur: 36 },
  { r: 150, ang: 130, sides: 6, size: 14, fill: '#1c66ff', stroke: '#1c66ff', dur: 44 },
  { r: 150, ang: -110, sides: 3, size: 10, fill: '#fff', stroke: '#34c5e8', dur: 44 },
  { r: 190, ang: 18, sides: 8, size: 9, fill: '#fff', stroke: '#0a2a72', dur: 52 },
  { r: 190, ang: 200, sides: 4, size: 8, fill: '#34c5e8', stroke: '#34c5e8', dur: 52 }];


  const polyPoints = (cx, cy, sides, size, rot = 0) => {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = Math.PI * 2 * i / sides + rot;
      pts.push(`${cx + Math.cos(a) * size},${cy + Math.sin(a) * size}`);
    }
    return pts.join(' ');
  };

  return (
    <svg viewBox="0 0 580 440" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1c66ff" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#1c66ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="core-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#1c66ff" />
          <stop offset="100%" stopColor="#0a2a72" />
        </linearGradient>
        <linearGradient id="ring-grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#0a2a72" stopOpacity="0" />
          <stop offset="50%" stopColor="#0a2a72" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0a2a72" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* outer glow */}
      <circle cx={cx} cy={cy} r="200" fill="url(#core-glow)" />

      {/* concentric orbit rings (static, very subtle) */}
      {[70, 110, 150, 190].map((r, i) =>
      <circle key={r} cx={cx} cy={cy} r={r}
      fill="none" stroke="#0a2a72" strokeOpacity={0.08 + i * 0.02}
      strokeWidth="1" strokeDasharray="2 6" />
      )}

      {/* sweeping highlight ring */}
      <g style={{ transformOrigin: `${cx}px ${cy}px`, animation: 'spinSlow 24s linear infinite' }}>
        <circle cx={cx} cy={cy} r="190" fill="none" stroke="url(#ring-grad)" strokeWidth="1.5" />
      </g>
      <g style={{ transformOrigin: `${cx}px ${cy}px`, animation: 'spinSlowR 32s linear infinite' }}>
        <circle cx={cx} cy={cy} r="150" fill="none" stroke="url(#ring-grad)" strokeWidth="1.5" />
      </g>

      {/* central form: layered hexagons (suggesting tokenized core) */}
      <g style={{ transformOrigin: `${cx}px ${cy}px`, animation: 'spinSlow 50s linear infinite' }}>
        <polygon points={polyPoints(cx, cy, 6, 50)} fill="none" stroke="#0a2a72" strokeWidth="1" strokeOpacity="0.35" />
      </g>
      <g style={{ transformOrigin: `${cx}px ${cy}px`, animation: 'spinSlowR 40s linear infinite' }}>
        <polygon points={polyPoints(cx, cy, 6, 38)} fill="none" stroke="#0a2a72" strokeWidth="1" strokeOpacity="0.5" />
      </g>

      {/* core */}
      <circle cx={cx} cy={cy} r="26" fill="url(#core-fill)" />
      <circle cx={cx} cy={cy} r="26" fill="none" stroke="#34c5e8" strokeWidth="1" strokeOpacity="0.7">
        <animate attributeName="r" values="26;36;26" dur="4s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" values="0.7;0;0.7" dur="4s" repeatCount="indefinite" />
      </circle>
      {/* core inner highlight */}
      <polygon points={polyPoints(cx, cy, 6, 14)} fill="none" stroke="#34c5e8" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="3" fill="#34c5e8" />

      {/* tokens orbiting along their rings */}
      {tokens.map((t, i) => {
        const baseAng = t.ang * Math.PI / 180;
        const tx = cx + Math.cos(baseAng) * t.r;
        const ty = cy + Math.sin(baseAng) * t.r;
        const dir = i % 2 === 0 ? 'spinAround' : 'spinAroundR';
        return (
          <g key={i} style={{ transformOrigin: `${cx}px ${cy}px`, animation: `${dir} ${t.dur}s linear infinite` }}>
            <polygon points={polyPoints(tx, ty, t.sides, t.size)}
            fill={t.fill} stroke={t.stroke} strokeWidth="1.4" />
            {/* counter-rotate the polygon so it stays "upright" relative to viewer */}
          </g>);

      })}

      {/* faint cross-hair structural lines */}
      <line x1={cx - 220} y1={cy} x2={cx - 200} y2={cy} stroke="#0a2a72" strokeOpacity="0.2" strokeWidth="1" />
      <line x1={cx + 200} y1={cy} x2={cx + 220} y2={cy} stroke="#0a2a72" strokeOpacity="0.2" strokeWidth="1" />
      <line x1={cx} y1={cy - 220} x2={cx} y2={cy - 200} stroke="#0a2a72" strokeOpacity="0.2" strokeWidth="1" />
      <line x1={cx} y1={cy + 200} x2={cx} y2={cy + 220} stroke="#0a2a72" strokeOpacity="0.2" strokeWidth="1" />

      {/* small corner ticks — institutional feel */}
      <text x="20" y="420" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#6b7280" letterSpacing="2">
        FIG.01 — TOKENIZED ASSET STRUCTURE
      </text>
      <text x="560" y="420" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#6b7280" letterSpacing="2">
        COINSTRUCT.ALPHA
      </text>

      <style>{`
        @keyframes spinSlow  { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes spinSlowR { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
        @keyframes spinAround  { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes spinAroundR { from { transform: rotate(0deg); } to { transform: rotate(-360deg); } }
      `}</style>
    </svg>);

};

const IconExpand = () =>
<svg viewBox="0 0 32 32" width="28" height="28" fill="none">
    <rect x="4" y="4" width="10" height="10" rx="1.5" stroke="#0a2a72" strokeWidth="1.6" fill="#fff" />
    <rect x="18" y="4" width="10" height="10" rx="1.5" stroke="#0a2a72" strokeWidth="1.6" fill="#fff" />
    <rect x="4" y="18" width="10" height="10" rx="1.5" stroke="#0a2a72" strokeWidth="1.6" fill="#fff" />
    <rect x="18" y="18" width="10" height="10" rx="1.5" fill="#1c66ff" />
    <path d="M21 23 L25 23 M23 21 L23 25" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </svg>;


const IconToken = () =>
<svg viewBox="0 0 32 32" width="28" height="28" fill="none">
    <circle cx="16" cy="16" r="11" fill="#1c66ff" />
    <circle cx="16" cy="16" r="11" stroke="#0a2a72" strokeWidth="1.6" />
    <path d="M11 13 L21 13 M11 16 L21 16 M11 19 L17 19" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </svg>;


const IconChain = () =>
<svg viewBox="0 0 32 32" width="28" height="28" fill="none">
    <rect x="3" y="13" width="11" height="6" rx="3" stroke="#0a2a72" strokeWidth="1.6" fill="#fff" />
    <rect x="18" y="13" width="11" height="6" rx="3" stroke="#0a2a72" strokeWidth="1.6" fill="#1c66ff" />
    <line x1="13" y1="16" x2="19" y2="16" stroke="#0a2a72" strokeWidth="1.6" />
  </svg>;


/* Stylized "logo blocks" for cases — uses real wordmark text on a clean panel */
const CaseLogo = ({ name, sub, accent = '#0a1422' }) =>
<div style={{
  display: 'flex', flexDirection: 'column', justifyContent: 'center',
  height: 44
}}>
    <div style={{
    fontFamily: 'Inter Tight, sans-serif',
    fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em',
    color: accent, lineHeight: 1
  }}>
      {name}
    </div>
    {sub &&
  <div style={{

    fontSize: 9, letterSpacing: '0.16em', color: '#6b7280',
    marginTop: 6, textTransform: 'uppercase', fontFamily: "Inter"
  }}>
        {sub}
      </div>
  }
  </div>;


window.HeroFigure = HeroFigure;
window.IconExpand = IconExpand;
window.IconToken = IconToken;
window.IconChain = IconChain;
window.CaseLogo = CaseLogo;