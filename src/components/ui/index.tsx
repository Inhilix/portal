import type { CSSProperties, ReactNode } from 'react'

// ─── Button ──────────────────────────────────────────────────────────────────
type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

interface BtnProps {
  children: ReactNode
  variant?: BtnVariant
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  fullWidth?: boolean
  size?: 'sm' | 'md'
  style?: CSSProperties
}

const btnBase: CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  gap: '8px', fontWeight: 600, border: 'none', cursor: 'pointer',
  borderRadius: 'var(--radius-md)', transition: 'all var(--duration-base) var(--ease-standard)',
  whiteSpace: 'nowrap',
}
const btnVariants: Record<BtnVariant, CSSProperties> = {
  primary:   { background: 'var(--color-primary-600)', color: '#fff' },
  secondary: { background: 'transparent', color: 'var(--color-text-muted)', border: '1px solid var(--color-border)' },
  ghost:     { background: 'transparent', color: 'var(--color-text-muted)' },
  danger:    { background: 'var(--color-danger-100)', color: 'var(--color-danger-500)', border: '1px solid var(--color-danger-500)' },
}
const btnSizes = {
  sm: { fontSize: '13px', padding: '8px 16px' } as CSSProperties,
  md: { fontSize: '15px', padding: '12px 24px' } as CSSProperties,
}

export function Button({ children, variant = 'primary', onClick, type = 'button', disabled, fullWidth, size = 'md', style }: BtnProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ ...btnBase, ...btnVariants[variant], ...btnSizes[size], width: fullWidth ? '100%' : undefined, opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'pointer', ...style }}
    >
      {children}
    </button>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, style, onMouseEnter, onMouseLeave }: { children: ReactNode; style?: CSSProperties; onMouseEnter?: (e: React.MouseEvent<HTMLDivElement>) => void; onMouseLeave?: (e: React.MouseEvent<HTMLDivElement>) => void }) {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
      background: 'var(--color-bg-card)', border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-lg)', padding: '28px', boxShadow: 'var(--shadow-md)', ...style,
    }}>
      {children}
    </div>
  )
}

// ─── Input ────────────────────────────────────────────────────────────────────
interface InputProps {
  label: string
  error?: string
  type?: string
  placeholder?: string
  value?: string
  onChange?: (v: string) => void
  style?: CSSProperties
  registration?: Record<string, unknown>
}
export function Input({ label, error, type = 'text', placeholder, registration, style }: InputProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', ...style }}>
      <label style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)' }}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        {...(registration as object)}
        style={{
          background: 'var(--color-bg)', border: `1px solid ${error ? 'var(--color-danger-500)' : 'var(--color-border)'}`,
          borderRadius: 'var(--radius-md)', padding: '11px 14px', fontSize: 'var(--font-size-base)',
          color: 'var(--color-text)', outline: 'none', width: '100%',
        }}
      />
      {error && <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-danger-500)' }}>{error}</span>}
    </div>
  )
}

// ─── Select ───────────────────────────────────────────────────────────────────
interface SelectProps {
  label: string
  options: { value: string; label: string }[]
  registration?: Record<string, unknown>
  error?: string
}
export function Select({ label, options, registration, error }: SelectProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)' }}>{label}</label>
      <select
        {...(registration as object)}
        style={{
          background: 'var(--color-bg)', border: `1px solid ${error ? 'var(--color-danger-500)' : 'var(--color-border)'}`,
          borderRadius: 'var(--radius-md)', padding: '11px 14px', fontSize: 'var(--font-size-base)',
          color: 'var(--color-text)', outline: 'none', width: '100%', appearance: 'none',
        }}
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {error && <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-danger-500)' }}>{error}</span>}
    </div>
  )
}

// ─── Badge ────────────────────────────────────────────────────────────────────
type BadgeColor = 'primary' | 'success' | 'warning' | 'danger' | 'muted'
const badgeColors: Record<BadgeColor, CSSProperties> = {
  primary: { background: 'rgba(91,79,232,0.15)', color: 'var(--color-primary-600)' },
  success: { background: 'var(--color-success-100)', color: 'var(--color-success-500)' },
  warning: { background: 'var(--color-warning-100)', color: 'var(--color-warning-500)' },
  danger:  { background: 'var(--color-danger-100)',  color: 'var(--color-danger-500)' },
  muted:   { background: 'var(--color-border)',       color: 'var(--color-text-muted)' },
}
export function Badge({ children, color = 'primary', style: extraStyle }: { children: ReactNode; color?: BadgeColor; style?: CSSProperties }) {
  return (
    <span style={{
      ...badgeColors[color], borderRadius: 'var(--radius-full)',
      padding: '3px 10px', fontSize: 'var(--font-size-xs)', fontWeight: 600, display: 'inline-block',
      ...extraStyle,
    }}>{children}</span>
  )
}

// ─── Spinner ──────────────────────────────────────────────────────────────────
export function Spinner({ size = 32 }: { size?: number }) {
  return (
    <>
      <div style={{
        width: `${size}px`, height: `${size}px`,
        border: '3px solid var(--color-border)', borderTopColor: 'var(--color-primary-600)',
        borderRadius: '50%', animation: 'spin 0.7s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </>
  )
}
