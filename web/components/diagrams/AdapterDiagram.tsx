'use client'
export default function AdapterDiagram() {
  return (
    <svg viewBox="0 0 460 210" width="100%" style={{ maxHeight: 210 }}>
      <defs>
        <marker id="aah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ac)"/>
        </marker>
        <marker id="atr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="none" stroke="var(--border-hi)" strokeWidth="1"/>
        </marker>
        <style>{`
          @keyframes adp-client { 0%,100%{opacity:.35;} 15%,85%{opacity:1;} }
          @keyframes adp-adapt  { 0%,30%{opacity:.25;} 45%,75%{opacity:1;} 100%{opacity:.25;} }
          @keyframes adp-legacy { 0%,55%{opacity:.25;} 70%,90%{opacity:1;} 100%{opacity:.25;} }
          @keyframes adp-dot    { 0%{offset-distance:0%;opacity:1;} 85%{opacity:1;} 100%{offset-distance:100%;opacity:0;} }
          @keyframes adp-bridge { 0%,100%{opacity:.2;} 40%,70%{opacity:.9;} }

          .adp-cl { animation: adp-client 4.5s ease-in-out infinite; }
          .adp-ad { animation: adp-adapt  4.5s ease-in-out infinite; }
          .adp-lg { animation: adp-legacy 4.5s ease-in-out infinite; }
          .adp-fl { stroke-dasharray:7 4; animation: dash-flow 1s linear infinite; }

          .adp-dot1 { offset-path: path("M108,100 L142,100"); animation: adp-dot 4.5s ease-in infinite; }
          .adp-dot2 { offset-path: path("M272,176 L322,176"); animation: adp-dot 4.5s 2s ease-in infinite; }
          .adp-bridge { animation: adp-bridge 4.5s ease-in-out infinite; }
        `}</style>
      </defs>

      {/* Client */}
      <g className="adp-cl">
        <rect x="8" y="76" width="100" height="48" rx="8" fill="#1c2430" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="58" y="98" textAnchor="middle" fill="var(--ac)" fontSize="11" fontWeight="700" fontFamily="monospace">Client</text>
        <text x="58" y="114" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">run(Simulator&)</text>
      </g>
      <circle r="4" fill="var(--ac)" className="adp-dot1"/>
      <line x1="108" y1="100" x2="142" y2="100" className="adp-fl" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#aah)"/>

      {/* Target interface */}
      <rect x="144" y="60" width="128" height="78" rx="8" fill="#161b22" stroke="var(--border-hi)" strokeWidth="1" strokeDasharray="6 3"/>
      <text x="208" y="82" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">«interface»</text>
      <text x="208" y="98" textAnchor="middle" fill="var(--text-hi)" fontSize="12" fontWeight="700" fontFamily="monospace">Simulator</text>
      <line x1="152" y1="106" x2="264" y2="106" stroke="var(--border)" strokeWidth="1"/>
      <text x="208" y="122" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">start() step() stop()</text>

      {/* Adapter */}
      <g className="adp-ad">
        <rect x="144" y="156" width="128" height="36" rx="7" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="208" y="178" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">LegacySimAdapter</text>
      </g>
      <line x1="208" y1="138" x2="208" y2="156" stroke="var(--border-hi)" strokeWidth="1.2" markerEnd="url(#atr)"/>

      <circle r="4" fill="var(--text-mid)" className="adp-dot2"/>
      <line x1="272" y1="174" x2="322" y2="116" className="adp-fl" stroke="var(--text-mid)" strokeWidth="1.5" markerEnd="url(#aah)"/>

      {/* Bridge label */}
      <g className="adp-bridge">
        <text x="274" y="155" fill="var(--ac)" fontSize="9" fontFamily="monospace" fontWeight="600">delegates</text>
      </g>

      {/* Adaptee (legacy) */}
      <g className="adp-lg">
        <rect x="324" y="58" width="130" height="102" rx="8" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="389" y="82" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">LegacySimulator</text>
        <line x1="332" y1="90" x2="446" y2="90" stroke="var(--border)" strokeWidth="1"/>
        <text x="389" y="106" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">init_sim(argc,argv)</text>
        <text x="389" y="122" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">step_sim() → int</text>
        <text x="389" y="138" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">close_sim()</text>
      </g>

      <text x="8" y="202" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">Client only sees Simulator& — legacy C API hidden behind adapter</text>
    </svg>
  )
}
