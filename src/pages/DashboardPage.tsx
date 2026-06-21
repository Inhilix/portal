import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Card, Badge } from '../components/ui'
import { PageShell } from '../components/layout'

const QUICK_LINKS = [
  { to: '/profile', icon: '👤', label: 'Complete Your Profile', desc: 'Add GPA, test scores, and goals to unlock university matching.' },
  { to: '/sop',     icon: '✍️', label: 'Generate Your SOP',    desc: 'Create a tailored Statement of Purpose in seconds with AI.' },
]

const STATS = [
  { label: 'Profile Strength', value: '—', color: 'muted' as const },
  { label: 'Universities Matched', value: '0', color: 'primary' as const },
  { label: 'SOPs Generated', value: '0', color: 'success' as const },
]

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <PageShell>
      {/* Welcome header */}
      <div style={{ marginBottom: '40px' }}>
        <Badge color="primary" style={{ marginBottom: '12px' }}>Welcome back</Badge>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,4vw,2.4rem)', fontWeight: 800, marginBottom: '8px' }}>
          Hello, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '16px' }}>
          Your study-abroad dashboard. Pick up where you left off.
        </p>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginBottom: '32px' }}>
        {STATS.map(s => (
          <Card key={s.label} style={{ padding: '20px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 800, marginBottom: '6px' }}>{s.value}</div>
            <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: 500 }}>{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Quick links */}
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>Get started</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '16px' }}>
        {QUICK_LINKS.map(({ to, icon, label, desc }) => (
          <Link key={to} to={to} style={{ display: 'block', textDecoration: 'none' }}>
            <Card style={{
              display: 'flex', gap: '16px', alignItems: 'flex-start', cursor: 'pointer',
              transition: 'border-color var(--duration-base)',
            }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-primary-600)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'}
            >
              <div style={{ fontSize: '28px', lineHeight: 1 }}>{icon}</div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '6px' }}>{label}</div>
                <div style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{desc}</div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </PageShell>
  )
}
