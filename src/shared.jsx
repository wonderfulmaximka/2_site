/* Shared bits — header, footer, nav-row, common SVG primitives */
const wfShared = {};

wfShared.NavRow = function NavRow({ accent = "var(--accent)", style = {} }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "20px 64px", borderBottom: "2px solid var(--ink)",
      fontFamily: "var(--mono)", fontSize: 12, letterSpacing: 1,
      ...style
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <wfShared.LogoMark size={28} />
        <span style={{ fontFamily: "var(--hand)", fontWeight: 700, fontSize: 22, letterSpacing: 0.4 }}>
          Coinstruct
        </span>
      </div>
      <div style={{ display: "flex", gap: 28, color: "var(--ink-2)" }}>
        <span>EXPERTISE</span>
        <span>CASES</span>
        <span>HOW&nbsp;WE&nbsp;WORK</span>
        <span>PLATFORM</span>
      </div>
      <button className="btn accent" style={{ fontSize: 14, padding: "8px 14px", boxShadow: "3px 3px 0 var(--ink)" }}>
        Book a Strategy Call →
      </button>
    </div>
  );
};

wfShared.LogoMark = function LogoMark({ size = 36 }) {
  // sketchy stylization of the Coinstruct swirl
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <path d="M30 6 C 12 8, 6 28, 18 42 C 26 52, 44 50, 50 38"
            stroke="var(--accent-2)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M30 12 C 18 14, 14 28, 22 38 C 28 44, 40 42, 44 32"
            stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="50" cy="38" r="3" fill="var(--accent-2)" />
    </svg>
  );
};

wfShared.FooterCTA = function FooterCTA({ note }) {
  return (
    <div className="section" style={{ background: "var(--ink)", color: "var(--paper)", padding: "80px 64px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 40, alignItems: "end" }}>
        <div>
          <div style={{
            fontFamily: "var(--mono)", fontSize: 11, letterSpacing: 2, textTransform: "uppercase",
            color: "var(--accent)", borderTop: "2px solid var(--accent)", paddingTop: 6, marginBottom: 22,
            display: "inline-block"
          }}>
            Let's talk
          </div>
          <h2 style={{
            margin: 0, fontFamily: "var(--hand)", fontWeight: 700, fontSize: 64, lineHeight: 1.0,
            color: "var(--paper)", letterSpacing: -1
          }}>
            Let's discover your next<br/>blockchain strategy.
          </h2>
          <p style={{ fontFamily: "var(--hand)", fontSize: 20, color: "#cfcabb", maxWidth: 560, marginTop: 18 }}>
            Whether you're exploring crypto expansion, planning a token launch,
            or tokenizing real-world assets — we guide you from strategy to live product.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start" }}>
          <button className="btn accent" style={{ fontSize: 22, padding: "16px 24px" }}>
            Book a Strategy Call →
          </button>
          <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "#cfcabb", lineHeight: 1.7 }}>
            max@coinstruct.tech<br/>
            Maxim Krasnov · Founder &amp; CEO<br/>
            {note || "London · Limassol · Abu Dhabi"}
          </div>
        </div>
      </div>
      <div style={{
        marginTop: 64, paddingTop: 22, borderTop: "1px solid #333a44",
        display: "flex", justifyContent: "space-between",
        fontFamily: "var(--mono)", fontSize: 11, color: "#7e8590", letterSpacing: 1
      }}>
        <span>© 2026 COINSTRUCT</span>
        <span>TOKENIZATION ADVISORY &amp; EXECUTION</span>
        <span>PRIVACY · TERMS</span>
      </div>
    </div>
  );
};

/* Network-graph hero element */
wfShared.NetworkGraph = function NetworkGraph({ width = 460, height = 380 }) {
  const nodes = [
    { x: 80, y: 80, r: 18, label: "BANK" },
    { x: 230, y: 50, r: 14, label: "BROKER" },
    { x: 380, y: 100, r: 16, label: "RWA" },
    { x: 90, y: 220, r: 12, label: "CUSTODY" },
    { x: 240, y: 180, r: 26, label: "COIN" }, // hub
    { x: 380, y: 240, r: 14, label: "TOKEN" },
    { x: 140, y: 330, r: 12, label: "AML" },
    { x: 300, y: 330, r: 14, label: "L2" },
  ];
  const edges = [
    [0, 4], [1, 4], [2, 4], [3, 4], [5, 4], [6, 4], [7, 4],
    [0, 1], [2, 5], [6, 7], [3, 0]
  ];
  return (
    <svg width={width} height={height} viewBox="0 0 460 380" style={{ display: "block" }}>
      <defs>
        <pattern id="hatch1" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink)" strokeWidth="1" opacity="0.4" />
        </pattern>
      </defs>
      {edges.map(([a, b], i) => {
        const A = nodes[a], B = nodes[b];
        return (
          <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y}
                stroke="var(--ink)" strokeWidth="1.2" strokeDasharray={i % 2 ? "0" : "3 3"} opacity="0.6" />
        );
      })}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={n.r}
                  fill={i === 4 ? "var(--accent)" : "var(--paper)"}
                  stroke="var(--ink)" strokeWidth="2" />
          {i === 4 && <circle cx={n.x} cy={n.y} r={n.r + 6} fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="2 3" />}
          <text x={n.x} y={n.y + n.r + 14} textAnchor="middle"
                fontFamily="var(--mono)" fontSize="9" fill="var(--ink-2)" letterSpacing="1">
            {n.label}
          </text>
        </g>
      ))}
      <text x="20" y="370" fontFamily="var(--mono)" fontSize="9" fill="var(--muted)" letterSpacing="1">
        FIG.01 — TOKENIZATION GRAPH
      </text>
    </svg>
  );
};

/* Isometric blockchain stack */
wfShared.IsoStack = function IsoStack({ width = 480, height = 380 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 480 380">
      {[0, 1, 2, 3].map(i => {
        const y = 240 - i * 50;
        const fill = i === 1 ? "var(--accent)" : "var(--paper)";
        return (
          <g key={i}>
            <polygon points={`120,${y} 240,${y - 60} 360,${y} 240,${y + 60}`}
                     fill={fill} stroke="var(--ink)" strokeWidth="2" />
            <polygon points={`120,${y} 120,${y + 30} 240,${y + 90} 240,${y + 60}`}
                     fill="rgba(24,32,43,0.12)" stroke="var(--ink)" strokeWidth="2" />
            <polygon points={`240,${y + 60} 240,${y + 90} 360,${y + 30} 360,${y}`}
                     fill="rgba(24,32,43,0.06)" stroke="var(--ink)" strokeWidth="2" />
            <text x={250} y={y + 4} fontFamily="var(--mono)" fontSize="11" fill="var(--ink)">
              {["L1 · CHAIN", "L2 · CONTRACTS", "L3 · TOKEN", "APP"][i]}
            </text>
          </g>
        );
      })}
      <text x="20" y="370" fontFamily="var(--mono)" fontSize="9" fill="var(--muted)" letterSpacing="1">
        FIG.02 — ARCHITECTURE
      </text>
    </svg>
  );
};

/* Token flow diagram (horizontal pipeline) */
wfShared.TokenFlow = function TokenFlow({ width = 560, height = 200 }) {
  const stops = [
    { x: 40, label: "REAL ASSET" },
    { x: 180, label: "STRATEGY" },
    { x: 320, label: "TOKEN" },
    { x: 460, label: "MARKET" },
  ];
  return (
    <svg width={width} height={height} viewBox="0 0 560 200">
      <line x1="40" y1="100" x2="520" y2="100" stroke="var(--ink)" strokeWidth="2" strokeDasharray="4 4" />
      {stops.map((s, i) => (
        <g key={i}>
          <rect x={s.x - 20} y={80} width={40} height={40}
                fill={i === 2 ? "var(--accent)" : "var(--paper)"}
                stroke="var(--ink)" strokeWidth="2" />
          <text x={s.x} y={150} textAnchor="middle" fontFamily="var(--mono)" fontSize="10" fill="var(--ink-2)" letterSpacing="1">
            {s.label}
          </text>
        </g>
      ))}
      {/* arrows */}
      {[100, 240, 380].map((x, i) => (
        <path key={i} d={`M ${x + 20} 100 L ${x + 100} 100 M ${x + 92} 96 L ${x + 100} 100 L ${x + 92} 104`}
              fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      {/* annotation */}
      <text x="40" y="40" fontFamily="var(--hand)" fontSize="14" fill="var(--ink-2)">
        the path Coinstruct walks with you →
      </text>
    </svg>
  );
};

/* Bar chart placeholder */
wfShared.BarChart = function BarChart({ width = 280, height = 160 }) {
  const bars = [40, 80, 60, 100, 70, 130, 110, 150];
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <line x1="20" y1={height - 20} x2={width - 10} y2={height - 20} stroke="var(--ink)" strokeWidth="1.4" />
      {bars.map((h, i) => (
        <rect key={i} x={28 + i * 30} y={height - 20 - h} width={20} height={h}
              fill={i === bars.length - 1 ? "var(--accent)" : "rgba(24,32,43,0.15)"}
              stroke="var(--ink)" strokeWidth="1.2" />
      ))}
      <text x="20" y="14" fontFamily="var(--mono)" fontSize="9" fill="var(--muted)">
        ADOPTION ↗
      </text>
    </svg>
  );
};

/* Case data */
wfShared.cases = [
  {
    tag: "UTILITY TOKEN",
    name: "Perpetuals.com",
    sector: "Broker · NASDAQ: PDC",
    summary: "Tokenomics audit + utility token launch design for AI trained on 11.7B+ trades.",
    logo: "PERPETUALS"
  },
  {
    tag: "ASSET TOKENIZATION",
    name: "WIN Investments",
    sector: "Sport Industry · $7.4M AUM",
    summary: "Secondary market design for tokenized transfer rights · 50,000+ users.",
    logo: "WIN"
  },
  {
    tag: "BLOCKCHAIN INTEGRATION",
    name: "Arcams",
    sector: "Waste Transformation · UK",
    summary: "On-chain layer over Siemens SCADA · tokenized carbon credits.",
    logo: "ARCAMS"
  },
  {
    tag: "WEB3 STRATEGY",
    name: "ADI Foundation",
    sector: "Gov. Foundation · Abu Dhabi",
    summary: "Token positioning + go-to-market for IHC ($240B+) blockchain arm.",
    logo: "ADI"
  },
];

/* Areas of expertise data */
wfShared.areas = [
  {
    n: "01",
    title: "Crypto Expansion",
    body: "For trading firms, brokers, and financial platforms looking to add digital assets to their offering.",
    points: ["Spot · derivatives · staking", "MiCA / CASP licensing path", "Custody & wallet infra"]
  },
  {
    n: "02",
    title: "Asset Tokenization",
    body: "For businesses looking to tokenize and unlock liquidity from real-world assets.",
    points: ["Real estate · carbon · rights", "Token economics & supply", "Primary + secondary markets"]
  },
  {
    n: "03",
    title: "Blockchain Integration",
    body: "For companies looking to integrate blockchain into their existing infrastructure.",
    points: ["On-chain data anchoring", "Smart-contract architecture", "Hybrid cloud + chain stacks"]
  },
];

wfShared.howWeWork = [
  {
    phase: "PHASE 01",
    title: "Strategy",
    sub: "We design your tokenization strategy.",
    body: "Our platform tracks how firms globally adopt digital assets — what works, how it's structured, and what the ROI is. We use that data to shape an executable strategy for you.",
    items: [
      "Business & market assessment",
      "Regulatory pathway mapping (MiCA / CySEC / FCA)",
      "Target operating model & tech architecture",
      "Liquidity & go-to-market sequencing"
    ],
    deliv: "A board-ready strategy document, commercial models, compliance plan, and exec presentation."
  },
  {
    phase: "PHASE 02",
    title: "Execution",
    sub: "We execute as the crypto lead on your team.",
    body: "From technical integration to product buildout and regulatory compliance — we coordinate every workstream and ensure nothing falls through the gaps between legal, tech, and operations.",
    items: [
      "Regulatory & compliance execution (CASP, AML/CFT)",
      "Tech & infrastructure partner management",
      "Liquidity & market-making setup",
      "Operational readiness & launch support"
    ],
    deliv: "A live product, an internally trained team, and a documented operational playbook."
  }
];

window.wfShared = wfShared;
