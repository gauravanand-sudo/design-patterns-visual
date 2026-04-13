'use client'
export default function StrategyDiagram() {
  return (
    <svg viewBox="0 0 460 260" width="100%" style={{ maxHeight: 260 }}>
      <style>{`
        .str-ctx  { animation: node-activate 3s ease-in-out infinite; }
        .str-a    { animation: node-activate 3s 0.7s ease-in-out infinite; }
        .str-b    { animation: node-activate 3s 1.4s ease-in-out infinite; }
        .str-c    { animation: node-activate 3s 2.1s ease-in-out infinite; }
        .str-flow { stroke-dasharray: 8 4; animation: dash-flow 1s linear infinite; }
      `}</style>

      {/* Context */}
      <g className="str-ctx">
        <rect x="10" y="100" width="130" height="60" rx="8" fill="#1c2430" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="75" y="125" textAnchor="middle" fill="var(--ac)" fontSize="11" fontWeight="700" fontFamily="monospace">Context</text>
        <text x="75" y="143" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">strategy_</text>
      </g>

      {/* Interface */}
      <rect x="170" y="106" width="130" height="48" rx="8" fill="#161b22" stroke="var(--border-hi)" strokeWidth="1" strokeDasharray="6 3"/>
      <text x="235" y="127" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">«interface»</text>
      <text x="235" y="143" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">Strategy</text>

      {/* arrow context → interface */}
      <line x1="140" y1="130" x2="170" y2="130" className="str-flow" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#ah2)"/>

      {/* concrete strategies */}
      <g className="str-a">
        <rect x="340" y="30" width="110" height="50" rx="7" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="395" y="53" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">CoarseGrained</text>
        <text x="395" y="69" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">lock()</text>
      </g>
      <g className="str-b">
        <rect x="340" y="105" width="110" height="50" rx="7" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="395" y="128" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">FineGrained</text>
        <text x="395" y="144" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">lock()</text>
      </g>
      <g className="str-c">
        <rect x="340" y="180" width="110" height="50" rx="7" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="395" y="203" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">Atomic</text>
        <text x="395" y="219" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">lock()</text>
      </g>

      {/* arrows interface → concretes */}
      <line x1="300" y1="118" x2="340" y2="55"  stroke="var(--border-hi)" strokeWidth="1.2" markerEnd="url(#tri)"/>
      <line x1="300" y1="130" x2="340" y2="130" stroke="var(--border-hi)" strokeWidth="1.2" markerEnd="url(#tri)"/>
      <line x1="300" y1="142" x2="340" y2="205" stroke="var(--border-hi)" strokeWidth="1.2" markerEnd="url(#tri)"/>

      <text x="148" y="122" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">uses</text>
      <text x="305" y="100" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">implements</text>

      <defs>
        <marker id="ah2" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ac)"/>
        </marker>
        <marker id="tri" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="none" stroke="var(--border-hi)" strokeWidth="1"/>
        </marker>
      </defs>
    </svg>
  )
}
