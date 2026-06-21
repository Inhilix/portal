import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/profile',   label: 'My Profile' },
  { to: '/sop',       label: 'SOP Generator' },
]

export function Navbar() {
  const { pathname } = useLocation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(9,9,15,0.92)', backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--color-border)',
    }}>
      <div style={{
        maxWidth: '1140px', margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', height: '60px', gap: '32px',
      }}>
        <Link to="/dashboard" style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--color-text)' }}>
          Study<span style={{ color: 'var(--color-primary-600)' }}>AI</span>
        </Link>

        <div style={{ display: 'flex', gap: '4px', flex: 1 }}>
          {NAV_LINKS.map(({ to, label }) => {
            const active = pathname.startsWith(to)
            return (
              <Link key={to} to={to} style={{
                padding: '6px 14px', borderRadius: 'var(--radius-sm)',
                fontSize: '14px', fontWeight: 500,
                color: active ? 'var(--color-text)' : 'var(--color-text-muted)',
                background: active ? 'var(--color-border)' : 'transparent',
                transition: 'all var(--duration-fast)',
              }}>{label}</Link>
            )
          })}
        </div>

        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '50%',
              background: 'var(--color-primary-600)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '13px', fontWeight: 700, color: '#fff',
            }}>
              {user.name[0].toUpperCase()}
            </div>
            <button onClick={handleLogout} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: '13px', color: 'var(--color-text-muted)',
              padding: '4px 8px', borderRadius: 'var(--radius-sm)',
              transition: 'color var(--duration-fast)',
            }}>Sign out</button>
          </div>
        )}
      </div>
    </nav>
  )
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '40px 24px' }}>
      {children}
    </div>
  )
}
