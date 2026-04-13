'use client'
export default function FactoryDiagram() {
  return (
    <svg viewBox="0 0 460 260" width="100%" style={{ maxHeight: 260 }}>
      <style>{`
        .fac-cr  { animation: node-activate 3s ease-in-out infinite; }
        .fac-c1  { animation: node-activate 3s 1s ease-in-out infinite; }
        .fac-c2  { animation: node-activate 3s 2s ease-in-out infinite; }
        .fac-arr { stroke-dasharray: 8 4; animation: dash-flow 1s linear infinite; }
      `}</style>

      {/* Creator abstract */}
      <g className="fac-cr">
        <rect x="150" y="20" width="160" height="60" rx="8" fill="#161b22" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="230" y="44" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">«abstract»</text>
        <text x="230" y="60" textAnchor="middle" fill="var(--ac)" fontSize="12" fontWeight="700" fontFamily="monospace">Creator</text>
        <text x="230" y="73" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">make_lexer() →</text>
      </g>

      {/* fork lines */}
      <line x1="230" y1="80" x2="230" y2="108" stroke="var(--border-hi)" strokeWidth="1.2"/>
      <line x1="130" y1="108" x2="330" y2="108" stroke="var(--border-hi)" strokeWidth="1.2"/>
      <line x1="130" y1="108" x2="130" y2="128" stroke="var(--border-hi)" strokeWidth="1.2"/>
      <line x1="330" y1="108" x2="330" y2="128" stroke="var(--border-hi)" strokeWidth="1.2"/>

      {/* ConcreteCreator C */}
      <g className="fac-c1">
        <rect x="50" y="130" width="160" height="56" rx="8" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="130" y="154" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">CParserFactory</text>
        <text x="130" y="171" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">make_lexer() → CLexer</text>
      </g>

      {/* ConcreteCreator Verilog */}
      <g className="fac-c2">
        <rect x="250" y="130" width="160" height="56" rx="8" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="330" y="154" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">VerilogFactory</text>
        <text x="330" y="171" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">make_lexer() → VLexer</text>
      </g>

      {/* products */}
      <line x1="130" y1="186" x2="130" y2="210" className="fac-arr" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#fah)"/>
      <line x1="330" y1="186" x2="330" y2="210" className="fac-arr" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#fah)"/>

      <rect x="60" y="212" width="140" height="36" rx="6" fill="#1c2430" stroke="var(--ac)" strokeWidth="1"/>
      <text x="130" y="234" textAnchor="middle" fill="var(--ac)" fontSize="11" fontFamily="monospace">CLexer  :  Lexer</text>
      <rect x="258" y="212" width="144" height="36" rx="6" fill="#1c2430" stroke="var(--ac)" strokeWidth="1"/>
      <text x="330" y="234" textAnchor="middle" fill="var(--ac)" fontSize="11" fontFamily="monospace">VerilogLexer : Lexer</text>

      <defs>
        <marker id="fah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ac)"/>
        </marker>
      </defs>
    </svg>
  )
}
