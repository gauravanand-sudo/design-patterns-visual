'use client'
export default function BuilderDiagram() {
  return (
    <svg viewBox="0 0 460 240" width="100%" style={{ maxHeight: 240 }}>
      <style>{`
        .bld-dir  { animation: node-activate 4s ease-in-out infinite; }
        .bld-bld  { animation: node-activate 4s 1s ease-in-out infinite; }
        .bld-pro  { animation: node-activate 4s 2.5s ease-in-out infinite; }
        .bld-flow { stroke-dasharray: 8 4; animation: dash-flow 1s linear infinite; }
      `}</style>

      {/* Client / Director */}
      <g className="bld-dir">
        <rect x="8" y="90" width="100" height="60" rx="8" fill="#1c2430" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="58" y="114" textAnchor="middle" fill="var(--ac)" fontSize="11" fontWeight="700" fontFamily="monospace">Client</text>
        <text x="58" y="130" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">.threads(8)</text>
        <text x="58" y="143" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">.events(1M)</text>
      </g>

      <line x1="108" y1="120" x2="148" y2="120" className="bld-flow" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#bah)"/>

      {/* Builder */}
      <g className="bld-bld">
        <rect x="150" y="60" width="160" height="120" rx="8" fill="#161b22" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="230" y="84" textAnchor="middle" fill="var(--text-hi)" fontSize="12" fontWeight="700" fontFamily="monospace">SimConfigBuilder</text>
        <line x1="158" y1="92" x2="302" y2="92" stroke="var(--border)" strokeWidth="1"/>
        <text x="230" y="107" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">.threads(n) → *this</text>
        <text x="230" y="122" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">.events(n)  → *this</text>
        <text x="230" y="137" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">.sync(mode) → *this</text>
        <text x="230" y="152" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">.verbose()  → *this</text>
        <text x="230" y="168" textAnchor="middle" fill="var(--ac)" fontSize="11" fontWeight="600" fontFamily="monospace">.build()    → Config</text>
      </g>

      <line x1="310" y1="120" x2="350" y2="120" className="bld-flow" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#bah)"/>

      {/* Product */}
      <g className="bld-pro">
        <rect x="352" y="80" width="100" height="80" rx="8" fill="#1c2430" stroke="var(--ac)" strokeWidth="2"/>
        <text x="402" y="106" textAnchor="middle" fill="var(--ac)" fontSize="11" fontWeight="700" fontFamily="monospace">SimConfig</text>
        <line x1="360" y1="114" x2="444" y2="114" stroke="var(--border)" strokeWidth="1"/>
        <text x="402" y="128" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">threads = 8</text>
        <text x="402" y="141" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">events = 1M</text>
        <text x="402" y="154" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">sync = fine</text>
      </g>

      <text x="10" y="210" fill="var(--text-lo)" fontSize="10" fontFamily="monospace">Method chaining: each setter returns *this → fluent interface</text>

      <defs>
        <marker id="bah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ac)"/>
        </marker>
      </defs>
    </svg>
  )
}
