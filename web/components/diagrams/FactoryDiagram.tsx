'use client'
export default function FactoryDiagram() {
  return (
    <svg viewBox="0 0 460 265" width="100%" style={{ maxHeight: 265 }}>
      <defs>
        <marker id="fah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ac)"/>
        </marker>
        <marker id="ftr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="none" stroke="var(--border-hi)" strokeWidth="1"/>
        </marker>
        <style>{`
          @keyframes fac-choose { 0%,100%{opacity:.3;} 20%,80%{opacity:1;} }
          @keyframes fac-prod   { 0%,55%{opacity:0;} 65%,90%{opacity:1;} 100%{opacity:0;} }
          @keyframes fac-dot    { 0%{offset-distance:0%;opacity:1;} 80%{opacity:1;} 100%{offset-distance:100%;opacity:0;} }
          @keyframes fac-alt    { 0%,45%{opacity:.3;} 55%,100%{opacity:1;} }

          .fac-cr { animation: fac-choose 4s ease-in-out infinite; }
          .fac-c1 { animation: fac-choose 4s 0.8s ease-in-out infinite; }
          .fac-c2 { animation: fac-alt    4s 2s ease-in-out infinite; }
          .fac-p1 { animation: fac-prod   4s 1.2s ease-in-out infinite; }
          .fac-p2 { animation: fac-prod   4s 2.4s ease-in-out infinite; }
          .fac-arr { stroke-dasharray:8 4; animation: dash-flow 1.1s linear infinite; }

          .fac-dot1 { offset-path: path("M130,190 L130,214"); animation: fac-dot 4s 1.2s ease-in infinite; }
          .fac-dot2 { offset-path: path("M330,190 L330,214"); animation: fac-dot 4s 2.4s ease-in infinite; }
        `}</style>
      </defs>

      {/* Creator abstract */}
      <g className="fac-cr">
        <rect x="150" y="14" width="160" height="60" rx="8" fill="#161b22" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="230" y="38" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">«abstract»</text>
        <text x="230" y="54" textAnchor="middle" fill="var(--ac)" fontSize="12" fontWeight="700" fontFamily="monospace">Creator</text>
        <text x="230" y="68" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">make_lexer() →</text>
      </g>

      {/* fork down from creator */}
      <line x1="230" y1="74" x2="230" y2="104" stroke="var(--border-hi)" strokeWidth="1.2"/>
      <line x1="130" y1="104" x2="330" y2="104" stroke="var(--border-hi)" strokeWidth="1.2"/>
      <line x1="130" y1="104" x2="130" y2="124" stroke="var(--border-hi)" strokeWidth="1.2"/>
      <line x1="330" y1="104" x2="330" y2="124" stroke="var(--border-hi)" strokeWidth="1.2"/>

      {/* ConcreteCreator C */}
      <g className="fac-c1">
        <rect x="50" y="126" width="160" height="58" rx="8" fill="#1c2430" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="130" y="150" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">CParserFactory</text>
        <text x="130" y="166" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">make_lexer() →</text>
        <text x="130" y="178" textAnchor="middle" fill="var(--ac)" fontSize="10" fontFamily="monospace">CLexer</text>
      </g>

      {/* ConcreteCreator Verilog */}
      <g className="fac-c2">
        <rect x="250" y="126" width="160" height="58" rx="8" fill="#1c2430" stroke="var(--ac)" strokeWidth="1.5"/>
        <text x="330" y="150" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">VerilogFactory</text>
        <text x="330" y="166" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">make_lexer() →</text>
        <text x="330" y="178" textAnchor="middle" fill="var(--ac)" fontSize="10" fontFamily="monospace">VerilogLexer</text>
      </g>

      {/* product arrows */}
      <circle r="4" fill="var(--ac)" className="fac-dot1"/>
      <circle r="4" fill="var(--ac)" className="fac-dot2"/>
      <line x1="130" y1="184" x2="130" y2="214" className="fac-arr" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#fah)"/>
      <line x1="330" y1="184" x2="330" y2="214" className="fac-arr" stroke="var(--ac)" strokeWidth="1.5" markerEnd="url(#fah)"/>

      {/* Products */}
      <g className="fac-p1">
        <rect x="58" y="216" width="144" height="36" rx="6" fill="#1c2430" stroke="var(--ac)" strokeWidth="1"/>
        <text x="130" y="238" textAnchor="middle" fill="var(--ac)" fontSize="11" fontFamily="monospace">CLexer : Lexer</text>
      </g>
      <g className="fac-p2">
        <rect x="258" y="216" width="144" height="36" rx="6" fill="#1c2430" stroke="var(--ac)" strokeWidth="1"/>
        <text x="330" y="238" textAnchor="middle" fill="var(--ac)" fontSize="11" fontFamily="monospace">VLexer : Lexer</text>
      </g>
    </svg>
  )
}
