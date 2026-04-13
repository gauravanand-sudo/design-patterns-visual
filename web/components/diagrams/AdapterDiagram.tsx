'use client'
export default function AdapterDiagram() {
  return (
    <svg viewBox="0 0 460 200" width="100%" style={{ maxHeight: 200 }}>
      <style>{`
        .adp-cl  { animation: node-activate 3s ease-in-out infinite; }
        .adp-ad  { animation: node-activate 3s 1s ease-in-out infinite; }
        .adp-lg  { animation: node-activate 3s 2s ease-in-out infinite; }
        .adp-fl  { stroke-dasharray: 7 4; animation: dash-flow 1s linear infinite; }
      `}</style>

      {/* Client */}
      <g className="adp-cl">
        <rect x="8" y="76" width="100" height="48" rx="8" fill="#1c2430" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="58" y="98" textAnchor="middle" fill="var(--ac)" fontSize="11" fontWeight="700" fontFamily="monospace">Client</text>
        <text x="58" y="114" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">run(Simulator&)</text>
      </g>
      <line x1="108" y1="100" x2="140" y2="100" className="adp-fl" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#aah)"/>

      {/* Target interface */}
      <rect x="142" y="62" width="130" height="76" rx="8" fill="#161b22" stroke="var(--border-hi)" strokeWidth="1" strokeDasharray="6 3"/>
      <text x="207" y="84" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">«interface»</text>
      <text x="207" y="100" textAnchor="middle" fill="var(--text-hi)" fontSize="12" fontWeight="700" fontFamily="monospace">Simulator</text>
      <line x1="150" y1="108" x2="264" y2="108" stroke="var(--border)" strokeWidth="1"/>
      <text x="207" y="122" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">start() step() stop()</text>

      {/* Adapter */}
      <g className="adp-ad">
        <rect x="142" y="158" width="130" height="36" rx="7" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="207" y="180" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">LegacySimAdapter</text>
      </g>
      <line x1="207" y1="138" x2="207" y2="158" stroke="var(--border-hi)" strokeWidth="1.2" markerEnd="url(#atr)"/>

      <line x1="272" y1="176" x2="320" y2="176" className="adp-fl" stroke="var(--text-mid)" strokeWidth="1.5" markerEnd="url(#aah)"/>

      {/* Adaptee (legacy) */}
      <g className="adp-lg">
        <rect x="322" y="60" width="130" height="100" rx="8" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="387" y="84" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">LegacySimulator</text>
        <line x1="330" y1="92" x2="444" y2="92" stroke="var(--border)" strokeWidth="1"/>
        <text x="387" y="108" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">init_sim(argc,argv)</text>
        <text x="387" y="124" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">step_sim() → int</text>
        <text x="387" y="140" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">close_sim()</text>
      </g>

      <text x="280" y="168" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">delegates</text>
      <text x="8" y="195" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">Client only sees Simulator& — knows nothing about legacy C API underneath</text>

      <defs>
        <marker id="aah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ac)"/>
        </marker>
        <marker id="atr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="none" stroke="var(--border-hi)" strokeWidth="1"/>
        </marker>
      </defs>
    </svg>
  )
}
