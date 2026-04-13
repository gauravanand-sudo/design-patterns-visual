'use client'
export default function BuilderDiagram() {
  return (
    <svg viewBox="0 0 460 240" width="100%" style={{ maxHeight: 240 }}>
      <defs>
        <marker id="bah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ac)"/>
        </marker>
        <style>{`
          @keyframes bld-call   { 0%,100%{opacity:.35;} 30%,70%{opacity:1;} }
          @keyframes bld-chain  { 0%,100%{opacity:.25;} 10%{opacity:.25;} 20%,80%{opacity:1;} }
          @keyframes bld-build  { 0%,60%{opacity:.2;} 72%,90%{opacity:1;} 100%{opacity:.2;} }
          @keyframes bld-dot    { 0%{offset-distance:0%;opacity:1;} 85%{opacity:1;} 100%{offset-distance:100%;opacity:0;} }
          @keyframes bld-line-appear { 0%,55%{stroke-dashoffset:80;} 70%,95%{stroke-dashoffset:0;} 100%{stroke-dashoffset:80;} }

          .bld-dir { animation: bld-call  4.5s ease-in-out infinite; }
          .bld-bld { animation: bld-chain 4.5s ease-in-out infinite; }
          .bld-pro { animation: bld-build 4.5s ease-in-out infinite; }
          .bld-fl1 { stroke-dasharray:8 4; animation: dash-flow 1s linear infinite; }
          .bld-fl2 { stroke-dasharray:8 4; animation: dash-flow 1s 1.8s linear infinite; }

          .bld-dot1 { offset-path: path("M108,120 L150,120"); animation: bld-dot 4.5s ease-in infinite; }
          .bld-dot2 { offset-path: path("M310,120 L352,120"); animation: bld-dot 4.5s 2.5s ease-in infinite; }
        `}</style>
      </defs>

      {/* Client / Director */}
      <g className="bld-dir">
        <rect x="8" y="90" width="100" height="60" rx="8" fill="#1c2430" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="58" y="114" textAnchor="middle" fill="var(--ac)" fontSize="11" fontWeight="700" fontFamily="monospace">Client</text>
        <text x="58" y="130" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">.threads(8)</text>
        <text x="58" y="143" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">.events(1M)</text>
      </g>

      <circle r="4" fill="var(--ac)" className="bld-dot1"/>
      <line x1="108" y1="120" x2="150" y2="120" className="bld-fl1" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#bah)"/>

      {/* Builder */}
      <g className="bld-bld">
        <rect x="152" y="54" width="158" height="132" rx="8" fill="#161b22" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="231" y="78" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="700" fontFamily="monospace">SimConfigBuilder</text>
        <line x1="160" y1="86" x2="302" y2="86" stroke="var(--border)" strokeWidth="1"/>
        <text x="231" y="102" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">.threads(n) → *this</text>
        <text x="231" y="117" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">.events(n)  → *this</text>
        <text x="231" y="132" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">.sync(mode) → *this</text>
        <text x="231" y="147" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">.verbose()  → *this</text>
        <text x="231" y="164" textAnchor="middle" fill="var(--ac)" fontSize="11" fontWeight="600" fontFamily="monospace">.build()    → Config</text>
      </g>

      <circle r="4" fill="var(--ac)" className="bld-dot2"/>
      <line x1="310" y1="120" x2="352" y2="120" className="bld-fl2" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#bah)"/>

      {/* Product */}
      <g className="bld-pro">
        <rect x="354" y="76" width="98" height="88" rx="8" fill="#1c2430" stroke="var(--ac)" strokeWidth="2"/>
        <text x="403" y="100" textAnchor="middle" fill="var(--ac)" fontSize="11" fontWeight="700" fontFamily="monospace">SimConfig</text>
        <line x1="362" y1="108" x2="444" y2="108" stroke="var(--border)" strokeWidth="1"/>
        <text x="403" y="124" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">threads = 8</text>
        <text x="403" y="137" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">events = 1M</text>
        <text x="403" y="150" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">sync = fine</text>
      </g>

      <text x="10" y="215" fill="var(--text-lo)" fontSize="10" fontFamily="monospace">Method chaining: each setter returns *this → fluent interface</text>
    </svg>
  )
}
