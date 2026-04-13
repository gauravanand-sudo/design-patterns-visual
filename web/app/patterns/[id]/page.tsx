import { notFound } from 'next/navigation'
import Link from 'next/link'
import { patterns, categoryColor } from '@/lib/patterns'
import { diagramMap } from '@/lib/diagrams'
import StepWalkthrough from '@/components/StepWalkthrough'
import SnippetPanel from '@/components/SnippetPanel'

export function generateStaticParams() {
  return patterns.map((p) => ({ id: p.id }))
}

export default async function PatternPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const pattern = patterns.find((p) => p.id === id)
  if (!pattern) notFound()

  const color = categoryColor[pattern.category]
  const diagram = diagramMap[pattern.id]
  const idx = patterns.findIndex((p) => p.id === id)
  const prev = idx > 0 ? patterns[idx - 1] : null
  const next = idx < patterns.length - 1 ? patterns[idx + 1] : null

  return (
    <main style={{ maxWidth: '1060px', margin: '0 auto', padding: '48px 28px 100px' }}>

      {/* breadcrumb */}
      <Link href="/" style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--text-lo)', textDecoration: 'none' }}>
        ← All Patterns
      </Link>

      {/* ── Header ── */}
      <div style={{ marginTop: '28px', marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <span style={{
            fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.18em',
            textTransform: 'uppercase', color, border: `1px solid ${color}40`,
            background: `${color}12`, padding: '3px 10px', borderRadius: '4px',
          }}>
            {pattern.category}
          </span>
          <span style={{ fontFamily: 'monospace', fontSize: '10px', color: 'var(--text-lo)' }}>
            {pattern.participants.length} participants
          </span>
        </div>
        <h1 style={{
          fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 700,
          color: 'var(--text-hi)', letterSpacing: '-0.03em',
          lineHeight: 1.05, marginBottom: '14px',
        }}>
          {pattern.name}
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-mid)', maxWidth: '680px', lineHeight: 1.8 }}>
          {pattern.intent}
        </p>
      </div>

      {/* ── Problem Statement ── */}
      <div style={{
        borderLeft: `3px solid ${color}`,
        background: `${color}08`,
        borderRadius: '0 8px 8px 0',
        padding: '16px 20px',
        marginBottom: '44px',
      }}>
        <p style={{ fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color, marginBottom: '8px' }}>
          The Problem
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-hi)', lineHeight: 1.85 }}>
          {pattern.problem}
        </p>
      </div>

      {/* ── Diagram + Walkthrough (two col) ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '40px', alignItems: 'start' }}>

        {/* Diagram */}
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

        {/* Step walkthrough */}
        <div style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <StepWalkthrough steps={pattern.steps} color={color} />
        </div>
      </div>

      {/* ── Snippet Panels ── */}
      <div style={{ marginBottom: '40px' }}>
        <p style={{ fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-lo)', marginBottom: '16px' }}>
          Code Comparison
        </p>
        <SnippetPanel snippets={pattern.snippets} color={color} />
      </div>

      {/* ── Full Implementation ── */}
      <div style={{ marginBottom: '40px' }}>
        <p style={{ fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-lo)', marginBottom: '16px' }}>
          Full C++ Implementation
        </p>
        <div style={{
          background: '#0d1117',
          border: '1px solid var(--border)',
          borderRadius: '12px',
          overflow: 'hidden',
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
              {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
                <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
              ))}
            </div>
          </div>
          <pre style={{
            margin: 0, padding: '22px 20px', overflowX: 'auto',
            fontSize: '12.5px', lineHeight: 1.75,
            color: 'var(--text-hi)',
            fontFamily: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
            whiteSpace: 'pre',
          }}>
            <code>{pattern.cpp}</code>
          </pre>
        </div>
      </div>

      {/* ── Participants + Real World (two col) ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '64px' }}>

        {/* Participants */}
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

        {/* Real World */}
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

      {/* ── Prev / Next ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', borderTop: '1px solid var(--border)', paddingTop: '28px' }}>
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
      </div>
    </main>
  )
}
