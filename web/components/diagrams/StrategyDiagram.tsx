'use client'
export default function StrategyDiagram() {
  return (
    <svg viewBox="0 0 460 265" width="100%" style={{ maxHeight: 265 }}>
      <defs>
        <marker id="str-ah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ac)"/>
        </marker>
        <marker id="str-tri" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="none" stroke="var(--border-hi)" strokeWidth="1"/>
        </marker>
        <style>{`
          @keyframes str-ctx-pulse { 0%,100%{opacity:.4;} 40%,60%{opacity:1;} }
          @keyframes str-sel { 0%,100%{opacity:.3;stroke-width:1.5;} 33%{opacity:1;stroke-width:2.5;} }
          @keyframes str-dot { 0%{offset-distance:0%;opacity:1;} 80%{opacity:1;} 100%{offset-distance:100%;opacity:0;} }
          @keyframes str-swap { 0%,30%{opacity:.3;} 40%,90%{opacity:1;} 100%{opacity:.3;} }

          .str-ctx  { animation: str-ctx-pulse 3.6s ease-in-out infinite; }
          .str-a    { animation: str-sel 3.6s 0.2s ease-in-out infinite; }
          .str-b    { animation: str-sel 3.6s 1.4s ease-in-out infinite; }
          .str-c    { animation: str-sel 3.6s 2.6s ease-in-out infinite; }
          .str-flow { stroke-dasharray:8 4; animation: dash-flow 1s linear infinite; }

          .str-dot-a { offset-path: path("M140,130 L170,130"); animation: str-dot 3.6s 0.2s ease-in infinite; }
          .str-dot-b { offset-path: path("M140,130 L170,130"); animation: str-dot 3.6s 1.4s ease-in infinite; }
          .str-dot-c { offset-path: path("M140,130 L170,130"); animation: str-dot 3.6s 2.6s ease-in infinite; }

          .str-swap-a { animation: str-swap 3.6s 0.2s ease-in-out infinite; }
          .str-swap-b { animation: str-swap 3.6s 1.4s ease-in-out infinite; }
          .str-swap-c { animation: str-swap 3.6s 2.6s ease-in-out infinite; }
        `}</style>
      </defs>

      {/* Context */}
      <g className="str-ctx">
        <rect x="10" y="106" width="130" height="50" rx="8" fill="#1c2430" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="75" y="128" textAnchor="middle" fill="var(--ac)" fontSize="11" fontWeight="700" fontFamily="monospace">Context</text>
        <text x="75" y="146" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">strategy_</text>
      </g>

      {/* "uses" label with current strategy indicator */}
      <text className="str-swap-a" x="148" y="118" fill="var(--ac)" fontSize="9" fontFamily="monospace">CoarseGrained</text>
      <text className="str-swap-b" x="148" y="118" fill="var(--ac)" fontSize="9" fontFamily="monospace">FineGrained</text>
      <text className="str-swap-c" x="148" y="118" fill="var(--ac)" fontSize="9" fontFamily="monospace">Atomic</text>

      {/* flow arrow context → interface */}
      <line x1="140" y1="131" x2="170" y2="131" className="str-flow" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#str-ah)"/>
      <circle r="4" fill="var(--ac)" className="str-dot-a"/>
      <circle r="4" fill="var(--ac)" className="str-dot-b"/>
      <circle r="4" fill="var(--ac)" className="str-dot-c"/>

      {/* Interface */}
      <rect x="172" y="107" width="128" height="48" rx="8" fill="#161b22" stroke="var(--border-hi)" strokeWidth="1" strokeDasharray="6 3"/>
      <text x="236" y="128" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">«interface»</text>
      <text x="236" y="144" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">Strategy</text>

      {/* arrows interface → concretes */}
      <line x1="300" y1="120" x2="340" y2="57"  stroke="var(--border-hi)" strokeWidth="1.2" markerEnd="url(#str-tri)"/>
      <line x1="300" y1="131" x2="340" y2="131" stroke="var(--border-hi)" strokeWidth="1.2" markerEnd="url(#str-tri)"/>
      <line x1="300" y1="142" x2="340" y2="205" stroke="var(--border-hi)" strokeWidth="1.2" markerEnd="url(#str-tri)"/>

      {/* Concrete strategies */}
      <g className="str-a">
        <rect x="340" y="32" width="112" height="50" rx="7" fill="#1c2430" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="396" y="54" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">CoarseGrained</text>
        <text x="396" y="70" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">execute()</text>
      </g>
      <g className="str-b">
        <rect x="340" y="106" width="112" height="50" rx="7" fill="#1c2430" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="396" y="128" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">FineGrained</text>
        <text x="396" y="144" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">execute()</text>
      </g>
      <g className="str-c">
        <rect x="340" y="180" width="112" height="50" rx="7" fill="#1c2430" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="396" y="202" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">Atomic</text>
        <text x="396" y="218" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">execute()</text>
      </g>

      <text x="305" y="100" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">implements</text>
    </svg>
  )
}
