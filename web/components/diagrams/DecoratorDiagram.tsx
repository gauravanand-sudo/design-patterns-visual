'use client'
export default function DecoratorDiagram() {
  return (
    <svg viewBox="0 0 460 210" width="100%" style={{ maxHeight: 210 }}>
      <defs>
        <marker id="dah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--as)"/>
        </marker>
        <style>{`
          @keyframes dec-wave { 0%,100%{opacity:.3;} 15%,55%{opacity:1;} }
          @keyframes dec-dot  { 0%{offset-distance:0%;opacity:1;} 85%{opacity:1;} 100%{offset-distance:100%;opacity:0;} }
          @keyframes dec-wrap { 0%,100%{opacity:.2;} 20%,80%{opacity:.7;} }

          .dec-4 { animation: dec-wave 4s 0s ease-in-out infinite; }
          .dec-3 { animation: dec-wave 4s 0.7s ease-in-out infinite; }
          .dec-2 { animation: dec-wave 4s 1.4s ease-in-out infinite; }
          .dec-1 { animation: dec-wave 4s 2.1s ease-in-out infinite; }
          .dec-fl { stroke-dasharray:7 4; animation: dash-flow 0.9s linear infinite; }

          .dec-dot1 { offset-path: path("M98,100 L120,100"); animation: dec-dot 4s 0.7s ease-in infinite; }
          .dec-dot2 { offset-path: path("M210,100 L232,100"); animation: dec-dot 4s 1.4s ease-in infinite; }
          .dec-dot3 { offset-path: path("M322,100 L344,100"); animation: dec-dot 4s 2.1s ease-in infinite; }

          .dec-label { animation: dec-wrap 4s ease-in-out infinite; }
        `}</style>
      </defs>

      {/* FileStream — innermost */}
      <g className="dec-4">
        <rect x="8" y="70" width="90" height="60" rx="8" fill="#1c2430" stroke="var(--as)" strokeWidth="2"/>
        <text x="53" y="94" textAnchor="middle" fill="var(--as)" fontSize="10" fontWeight="700" fontFamily="monospace">FileStream</text>
        <text x="53" y="110" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">read(buf,n)</text>
        <text x="53" y="122" textAnchor="middle" fill="var(--text-lo)" fontSize="8" fontFamily="monospace">«raw I/O»</text>
      </g>
      <circle r="4" fill="var(--as)" className="dec-dot1"/>
      <line x1="98" y1="100" x2="120" y2="100" className="dec-fl" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#dah)"/>

      {/* BufferedStream */}
      <g className="dec-3">
        <rect x="122" y="58" width="90" height="82" rx="8" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="167" y="82" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">Buffered</text>
        <text x="167" y="96" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">Stream</text>
        <text x="167" y="112" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">read(buf,n)</text>
        <text x="167" y="126" textAnchor="middle" fill="var(--text-lo)" fontSize="8" fontFamily="monospace">«+buffering»</text>
      </g>
      <circle r="4" fill="var(--as)" className="dec-dot2"/>
      <line x1="212" y1="100" x2="232" y2="100" className="dec-fl" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#dah)"/>

      {/* CryptoStream */}
      <g className="dec-2">
        <rect x="234" y="46" width="90" height="108" rx="8" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="279" y="72" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">Crypto</text>
        <text x="279" y="86" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">Stream</text>
        <text x="279" y="102" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">read(buf,n)</text>
        <text x="279" y="118" textAnchor="middle" fill="var(--text-lo)" fontSize="8" fontFamily="monospace">«+encryption»</text>
        <text x="279" y="130" textAnchor="middle" fill="var(--text-lo)" fontSize="8" fontFamily="monospace">inner_→read()</text>
      </g>
      <circle r="4" fill="var(--as)" className="dec-dot3"/>
      <line x1="324" y1="100" x2="346" y2="100" className="dec-fl" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#dah)"/>

      {/* Client */}
      <g className="dec-1">
        <rect x="348" y="34" width="104" height="130" rx="8" fill="#161b22" stroke="var(--as)" strokeWidth="2"/>
        <text x="400" y="58" textAnchor="middle" fill="var(--as)" fontSize="11" fontWeight="700" fontFamily="monospace">Client</text>
        <line x1="356" y1="66" x2="444" y2="66" stroke="var(--border)" strokeWidth="1"/>
        <text x="400" y="82" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">Stream* s =</text>
        <text x="400" y="97" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">Crypto(</text>
        <text x="400" y="111" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">  Buffered(</text>
        <text x="400" y="125" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">    File(fd)))</text>
        <text x="400" y="147" textAnchor="middle" fill="var(--as)" fontSize="9" fontFamily="monospace">s→read(...);</text>
      </g>

      {/* wrapping label */}
      <g className="dec-label">
        <text x="120" y="174" fill="var(--as)" fontSize="9" fontFamily="monospace">← each layer wraps inner_ →</text>
      </g>
      <text x="8" y="196" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">Same Stream interface — behavior added transparently at each layer</text>
    </svg>
  )
}
