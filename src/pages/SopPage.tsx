import { useState } from 'react'
import { useSopGenerator } from '../hooks/useSopGenerator'
import { Card, Button, Spinner, Badge } from '../components/ui'
import { PageShell } from '../components/layout'
import type { Profile } from '../types'

const STORAGE_KEY = 'studyai-profile-l4'

function loadProfile(): Partial<Profile> {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') } catch { return {} }
}

export default function SopPage() {
  const { job, status, generate, reset } = useSopGenerator()
  const [copied, setCopied] = useState(false)

  function handleGenerate() {
    const saved = loadProfile()
    generate({
      gpa: saved.gpa ?? null,
      ieltsScore: saved.ieltsScore ?? null,
      targetCountry: saved.targetCountry || 'your country',
      targetDegree: saved.targetDegree || 'Master\'s',
      fieldOfStudy: saved.fieldOfStudy || 'your field',
    })
  }

  async function handleCopy() {
    if (!job?.content) return
    await navigator.clipboard.writeText(job.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <PageShell>
      <div style={{ marginBottom: '32px' }}>
        <Badge color="primary" style={{ marginBottom: '12px' }}>SOP Generator</Badge>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Statement of Purpose</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Generate a personalised SOP draft from your saved profile in seconds.</p>
      </div>

      <Card style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '17px', marginBottom: '4px' }}>Generate your SOP</div>
            <div style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>
              Uses your profile data (GPA, IELTS, target country, field).{' '}
              <a href="/profile" style={{ color: 'var(--color-primary-600)' }}>Edit profile →</a>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            {status !== 'idle' && (
              <Button variant="ghost" size="sm" onClick={reset}>Clear</Button>
            )}
            <Button onClick={handleGenerate} disabled={status === 'pending'} size="sm">
              {status === 'pending' ? 'Generating…' : status === 'complete' ? 'Regenerate' : 'Generate SOP'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Status: pending */}
      {status === 'pending' && (
        <Card style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', padding: '56px', textAlign: 'center' }}>
          <Spinner size={40} />
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 700, marginBottom: '6px' }}>Writing your SOP…</div>
            <div style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>This usually takes a few seconds.</div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['Analysing profile', 'Drafting structure', 'Writing content', 'Finalising'].map((step, i) => (
              <div key={step} style={{
                padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '12px',
                background: 'var(--color-border)', color: 'var(--color-text-muted)',
                animation: `pulse 1.5s ease-in-out ${i * 0.3}s infinite`,
              }}>{step}</div>
            ))}
          </div>
          <style>{`
            @keyframes pulse {
              0%, 100% { opacity: 0.4; }
              50% { opacity: 1; }
            }
          `}</style>
        </Card>
      )}

      {/* Status: complete */}
      {status === 'complete' && job?.content && (
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Badge color="success">✓ Generated</Badge>
              <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Task ID: {job.taskId}</span>
            </div>
            <Button variant="secondary" size="sm" onClick={handleCopy}>
              {copied ? '✓ Copied!' : 'Copy to clipboard'}
            </Button>
          </div>

          <pre style={{
            whiteSpace: 'pre-wrap', wordBreak: 'break-word',
            fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.85,
            color: 'var(--color-text)', background: 'var(--color-bg)',
            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)',
            padding: '24px', overflowX: 'auto',
          }}>
            {job.content}
          </pre>
        </Card>
      )}

      {/* Status: idle */}
      {status === 'idle' && (
        <Card style={{ textAlign: 'center', padding: '60px 40px', color: 'var(--color-text-muted)' }}>
          <div style={{ fontSize: '40px', marginBottom: '16px' }}>✍️</div>
          <div style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px', color: 'var(--color-text)' }}>Your SOP will appear here</div>
          <div style={{ fontSize: '14px' }}>Click "Generate SOP" above to start.</div>
        </Card>
      )}
    </PageShell>
  )
}
