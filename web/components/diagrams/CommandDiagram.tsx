'use client'
export default function CommandDiagram() {
  return (
    <svg viewBox="0 0 460 245" width="100%" style={{ maxHeight: 245 }}>
      <defs>
        <marker id="cha" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ab)"/>
        </marker>
        <marker id="chb" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--text-mid)"/>
        </marker>
        <style>{`
          @keyframes cmd-push  { 0%,100%{opacity:.35;} 25%,50%{opacity:1;} }
          @keyframes cmd-exec  { 0%,40%{opacity:.3;} 55%,80%{opacity:1;} 100%{opacity:.3;} }
          @keyframes cmd-recv  { 0%,65%{opacity:.3;} 75%,95%{opacity:1;} 100%{opacity:.3;} }
          @keyframes cmd-dot   { 0%{offset-distance:0%;opacity:1;} 85%{opacity:1;} 100%{offset-distance:100%;opacity:0;} }
          @keyframes cmd-undoBlink { 0%,100%{opacity:.2;} 70%,85%{opacity:.9;} }

          .cmd-client   { animation: cmd-push 4s ease-in-out infinite; }
          .cmd-invoker  { animation: cmd-exec 4s ease-in-out infinite; }
          .cmd-cmd      { animation: cmd-exec 4s 0.8s ease-in-out infinite; }
          .cmd-receiver { animation: cmd-recv 4s ease-in-out infinite; }
          .cmd-fl1 { stroke-dasharray:8 4; animation: dash-flow 1s linear infinite; }
          .cmd-fl2 { stroke-dasharray:8 4; animation: dash-flow 1s 0.8s linear infinite; }

          .cmd-dot1 { offset-path: path("M98,120 L130,120"); animation: cmd-dot 4s ease-in infinite; }
          .cmd-dot2 { offset-path: path("M230,120 L260,120"); animation: cmd-dot 4s 1.6s ease-in infinite; }
          .cmd-dot3 { offset-path: path("M380,120 L390,120"); animation: cmd-dot 4s 2.8s ease-in infinite; }
          .cmd-undo { animation: cmd-undoBlink 4s 3.2s ease-in-out infinite; }
        `}</style>
      </defs>

      {/* Client */}
      <g className="cmd-client">
        <rect x="8" y="96" width="90" height="48" rx="7" fill="#1c2430" stroke="var(--ab)" strokeWidth="1.5"/>
        <text x="53" y="118" textAnchor="middle" fill="var(--ab)" fontSize="11" fontWeight="700" fontFamily="monospace">Client</text>
        <text x="53" y="134" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">creates</text>
      </g>
      <circle r="4" fill="var(--ab)" className="cmd-dot1"/>
      <line x1="98" y1="120" x2="130" y2="120" className="cmd-fl1" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#cha)"/>
      <text x="104" y="112" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">push(cmd)</text>

      {/* Invoker */}
      <g className="cmd-invoker">
        <rect x="132" y="96" width="98" height="48" rx="7" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="181" y="117" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">Invoker</text>
        <text x="181" y="133" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">execute()</text>
      </g>
      <circle r="4" fill="var(--text-mid)" className="cmd-dot2"/>
      <line x1="230" y1="120" x2="260" y2="120" className="cmd-fl2" stroke="var(--text-mid)" strokeWidth="1.5" markerEnd="url(#chb)"/>

      {/* Command interface */}
      <g className="cmd-cmd">
        <rect x="262" y="70" width="120" height="100" rx="7" fill="#161b22" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="322" y="94" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">«Command»</text>
        <text x="322" y="110" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">ICommand</text>
        <line x1="270" y1="118" x2="374" y2="118" stroke="var(--border)" strokeWidth="1"/>
        <text x="322" y="134" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">execute()</text>
        <text x="322" y="150" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">undo()</text>
      </g>

      {/* Receiver */}
      <g className="cmd-receiver">
        <rect x="392" y="96" width="62" height="48" rx="7" fill="#1c2430" stroke="var(--ab)" strokeWidth="1.5"/>
        <text x="423" y="118" textAnchor="middle" fill="var(--ab)" fontSize="10" fontWeight="600" fontFamily="monospace">Receiver</text>
        <text x="423" y="134" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">action()</text>
      </g>
      <circle r="4" fill="var(--ab)" className="cmd-dot3"/>
      <line x1="382" y1="120" x2="392" y2="120" className="cmd-fl1" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#cha)"/>

      {/* undo stack */}
      <g className="cmd-undo">
        <rect x="100" y="182" width="222" height="30" rx="5" fill="#161b22" stroke="var(--border)" strokeWidth="1"/>
        <text x="211" y="201" textAnchor="middle" fill="var(--text-lo)" fontSize="10" fontFamily="monospace">history stack [ cmd3 | cmd2 | cmd1 ]</text>
      </g>
      <line x1="181" y1="144" x2="181" y2="182" stroke="var(--border-hi)" strokeWidth="1" strokeDasharray="4 3"/>
      <text x="187" y="168" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">push on execute</text>
    </svg>
  )
}
