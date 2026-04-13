import { notFound } from 'next/navigation'
import Link from 'next/link'
import { patterns, categoryColor } from '@/lib/patterns'
import { diagramMap } from '@/lib/diagrams'

export function generateStaticParams() {
  return patterns.map((p) => ({ id: p.id }))
}

export default async function PatternPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const pattern = patterns.find((p) => p.id === id)
  if (!pattern) notFound()

  const color = categoryColor[pattern.category]
  const diagram = diagramMap[pattern.id]

  return (
    <main style={{ maxWidth: '980px', margin: '0 auto', padding: '48px 28px 100px' }}>

      {/* breadcrumb */}
      <Link href="/" style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--text-lo)', textDecoration: 'none' }}>
        ← All Patterns
      </Link>

      {/* header */}
      <div style={{ marginTop: '28px', marginBottom: '48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <span style={{
            fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.18em',
            textTransform: 'uppercase', color, border: `1px solid ${color}40`,
            background: `${color}12`, padding: '3px 10px', borderRadius: '4px',
          }}>
            {pattern.category}
          </span>
        </div>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 46px)', fontWeight: 700, color: 'var(--text-hi)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: '14px' }}>
          {pattern.name}
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-mid)', maxWidth: '620px', lineHeight: 1.8 }}>
          {pattern.intent}
        </p>
      </div>

      {/* two-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'start' }}>

        {/* LEFT: diagram + real world */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* diagram */}
          <div style={{
            background: 'var(--surface)',
            border: `1px solid ${color}40`,
            borderRadius: '12px',
            padding: '24px 20px',
          }}>
            <p style={{ fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-lo)', marginBottom: '20px' }}>
              Structure
            </p>
            {diagram}
          </div>

          {/* participants */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '20px' }}>
            <p style={{ fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-lo)', marginBottom: '14px' }}>
              Participants
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              {pattern.participants.map((p) => (
                <span key={p} style={{
                  fontFamily: 'monospace', fontSize: '12px',
                  color: 'var(--text-hi)', background: 'var(--surface-2)',
                  border: `1px solid ${color}30`, borderRadius: '5px', padding: '4px 10px',
                }}>
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* real-world usage */}
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '20px' }}>
            <p style={{ fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-lo)', marginBottom: '16px' }}>
              Where it is used
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {pattern.realWorld.map((rw) => (
                <div key={rw.context}>
                  <p style={{ fontFamily: 'monospace', fontSize: '11px', color, fontWeight: 600, marginBottom: '4px' }}>
                    {rw.context}
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--text-mid)', lineHeight: 1.75 }}>
                    {rw.example}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: code */}
        <div style={{
          background: '#0d1117',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          overflow: 'hidden',
          position: 'sticky',
          top: '24px',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 20px', borderBottom: '1px solid var(--border)',
            background: 'var(--surface)',
          }}>
            <span style={{ fontFamily: 'monospace', fontSize: '11px', color: 'var(--text-lo)', letterSpacing: '0.05em' }}>
              C++ · {pattern.name}
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['#ff5f57','#febc2e','#28c840'].map((c) => (
                <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
              ))}
            </div>
          </div>
          <pre style={{
            margin: 0,
            padding: '22px 20px',
            overflowX: 'auto',
            fontSize: '12.5px',
            lineHeight: 1.75,
            color: 'var(--text-hi)',
            fontFamily: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
            whiteSpace: 'pre',
          }}>
            <code dangerouslySetInnerHTML={{ __html: highlight(pattern.cpp) }} />
          </pre>
        </div>
      </div>

      {/* pattern navigation */}
      <div style={{ marginTop: '64px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        {(() => {
          const idx = patterns.findIndex((p) => p.id === id)
          const prev = idx > 0 ? patterns[idx - 1] : null
          const next = idx < patterns.length - 1 ? patterns[idx + 1] : null
          return (
            <>
              {prev ? (
                <Link href={`/patterns/${prev.id}`} style={{ textDecoration: 'none', fontFamily: 'monospace', fontSize: '13px', color: 'var(--text-mid)' }}>
                  ← {prev.name}
                </Link>
              ) : <span />}
              {next ? (
                <Link href={`/patterns/${next.id}`} style={{ textDecoration: 'none', fontFamily: 'monospace', fontSize: '13px', color: 'var(--text-mid)' }}>
                  {next.name} →
                </Link>
              ) : <span />}
            </>
          )
        })()}
      </div>
    </main>
  )
}

/* minimal token coloring — no external deps */
function highlight(code: string): string {
  return code
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/(\/\/[^\n]*)/g, '<span style="color:#8b949e">$1</span>')
    .replace(/\b(struct|class|virtual|override|public|private|void|int|bool|auto|const|static|explicit|return|new|delete|using|typename|template|namespace|include|nullptr|true|false|default)\b/g,
      '<span style="color:#ff7b72">$1</span>')
    .replace(/(std|size_t|uint64_t|string_view|string|unique_ptr|vector|stack|atomic|mutex|lock_guard|span|function)(?=::|\b)/g,
      '<span style="color:#79c0ff">$1</span>')
    .replace(/"([^"]*)"/g, '<span style="color:#a5d6ff">"$1"</span>')
    .replace(/\b(\d+)\b/g, '<span style="color:#f2cc60">$1</span>')
}
