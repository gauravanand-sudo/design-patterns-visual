'use client'
export default function VisitorDiagram() {
  return (
    <svg viewBox="0 0 460 260" width="100%" style={{ maxHeight: 260 }}>
      <style>{`
        .vis-v  { animation: node-activate 4s ease-in-out infinite; }
        .vis-e1 { animation: node-activate 4s 1.3s ease-in-out infinite; }
        .vis-e2 { animation: node-activate 4s 2.6s ease-in-out infinite; }
        .vis-flow { stroke-dasharray: 7 4; animation: dash-flow 1.1s linear infinite; }
      `}</style>

      {/* Visitor */}
      <g className="vis-v">
        <rect x="8" y="80" width="150" height="100" rx="8" fill="#161b22" stroke="var(--as)" strokeWidth="1.5"/>
        <text x="83" y="104" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">«interface»</text>
        <text x="83" y="120" textAnchor="middle" fill="var(--as)" fontSize="12" fontWeight="700" fontFamily="monospace">ASTVisitor</text>
        <line x1="16" y1="128" x2="150" y2="128" stroke="var(--border)" strokeWidth="1"/>
        <text x="83" y="143" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">visit(NumberExpr&)</text>
        <text x="83" y="158" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">visit(BinaryExpr&)</text>
        <text x="83" y="173" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">visit(CallExpr&)</text>
      </g>

      {/* concrete visitor */}
      <rect x="8" y="198" width="150" height="36" rx="7" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
      <text x="83" y="220" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">TypeChecker</text>

      <line x1="83" y1="180" x2="83" y2="198" stroke="var(--border-hi)" strokeWidth="1.2" markerEnd="url(#vtr)"/>

      {/* AST elements */}
      <g className="vis-e1">
        <rect x="220" y="50" width="220" height="60" rx="8" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="330" y="76" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">NumberExpr</text>
        <text x="330" y="94" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">accept(ASTVisitor& v) → v.visit(*this)</text>
      </g>
      <g className="vis-e2">
        <rect x="220" y="150" width="220" height="60" rx="8" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="330" y="176" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">BinaryExpr</text>
        <text x="330" y="194" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">accept(ASTVisitor& v) → v.visit(*this)</text>
      </g>

      {/* double dispatch arrows */}
      <line x1="158" y1="120" x2="220" y2="80"  className="vis-flow" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#vah)"/>
      <line x1="158" y1="140" x2="220" y2="180" className="vis-flow" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#vah)"/>
      <text x="162" y="115" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">visit(e)</text>
      <text x="162" y="170" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">visit(e)</text>

      <text x="222" y="240" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">Double dispatch: element.accept(visitor) → visitor.visit(element)</text>

      <defs>
        <marker id="vah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--as)"/>
        </marker>
        <marker id="vtr" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="none" stroke="var(--border-hi)" strokeWidth="1"/>
        </marker>
      </defs>
    </svg>
  )
}
