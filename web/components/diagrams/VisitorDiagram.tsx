'use client'
export default function VisitorDiagram() {
  return (
    <svg viewBox="0 0 460 265" width="100%" style={{ maxHeight: 265 }}>
      <defs>
        <marker id="vah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--as)"/>
        </marker>
        <marker id="vtr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="none" stroke="var(--border-hi)" strokeWidth="1"/>
        </marker>
        <style>{`
          @keyframes vis-visit  { 0%,100%{opacity:.35;} 25%,75%{opacity:1;} }
          @keyframes vis-accept { 0%,35%{opacity:.25;} 50%,80%{opacity:1;} 100%{opacity:.25;} }
          @keyframes vis-dot    { 0%{offset-distance:0%;opacity:1;} 85%{opacity:1;} 100%{offset-distance:100%;opacity:0;} }
          @keyframes vis-dispatch { 0%,75%{opacity:0;} 80%,92%{opacity:1;} 100%{opacity:0;} }

          .vis-v  { animation: vis-visit  4.5s ease-in-out infinite; }
          .vis-e1 { animation: vis-accept 4.5s 0.8s ease-in-out infinite; }
          .vis-e2 { animation: vis-accept 4.5s 2.2s ease-in-out infinite; }
          .vis-fl { stroke-dasharray:7 4; animation: dash-flow 1.1s linear infinite; }

          .vis-dot1 { offset-path: path("M158,120 L220,80"); animation: vis-dot 4.5s 0.8s ease-in infinite; }
          .vis-dot2 { offset-path: path("M158,140 L220,180"); animation: vis-dot 4.5s 2.2s ease-in infinite; }
          .vis-dispatch { animation: vis-dispatch 4.5s ease-in-out infinite; }
        `}</style>
      </defs>

      {/* Visitor interface */}
      <g className="vis-v">
        <rect x="8" y="80" width="150" height="104" rx="8" fill="#161b22" stroke="var(--as)" strokeWidth="1.5"/>
        <text x="83" y="104" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">«interface»</text>
        <text x="83" y="120" textAnchor="middle" fill="var(--as)" fontSize="12" fontWeight="700" fontFamily="monospace">ASTVisitor</text>
        <line x1="16" y1="128" x2="150" y2="128" stroke="var(--border)" strokeWidth="1"/>
        <text x="83" y="143" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">visit(NumberExpr&)</text>
        <text x="83" y="158" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">visit(BinaryExpr&)</text>
        <text x="83" y="173" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">visit(CallExpr&)</text>
      </g>

      {/* concrete visitor */}
      <rect x="8" y="200" width="150" height="36" rx="7" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
      <text x="83" y="222" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">TypeChecker</text>
      <line x1="83" y1="184" x2="83" y2="200" stroke="var(--border-hi)" strokeWidth="1.2" markerEnd="url(#vtr)"/>

      {/* AST elements */}
      <g className="vis-e1">
        <rect x="218" y="44" width="232" height="60" rx="8" fill="#1c2430" stroke="var(--as)" strokeWidth="1.5"/>
        <text x="334" y="70" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">NumberExpr</text>
        <text x="334" y="88" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">accept(v) → v.visit(*this)</text>
      </g>
      <g className="vis-e2">
        <rect x="218" y="150" width="232" height="60" rx="8" fill="#1c2430" stroke="var(--as)" strokeWidth="1.5"/>
        <text x="334" y="176" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">BinaryExpr</text>
        <text x="334" y="194" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">accept(v) → v.visit(*this)</text>
      </g>

      {/* double dispatch arrows */}
      <circle r="4" fill="var(--as)" className="vis-dot1"/>
      <circle r="4" fill="var(--as)" className="vis-dot2"/>
      <line x1="158" y1="120" x2="218" y2="74"  className="vis-fl" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#vah)"/>
      <line x1="158" y1="140" x2="218" y2="180" className="vis-fl" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#vah)"/>
      <text x="163" y="112" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">visit(e)</text>
      <text x="163" y="168" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">visit(e)</text>

      {/* "double dispatch" annotation */}
      <g className="vis-dispatch">
        <text x="220" y="244" fill="var(--as)" fontSize="9" fontFamily="monospace" fontWeight="600">double dispatch</text>
      </g>
      <text x="220" y="256" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">element.accept(v) → v.visit(element)</text>
    </svg>
  )
}
