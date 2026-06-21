import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Card, Button, Input } from '../components/ui'
import type { User } from '../types'

const schema = z.object({
  email:    z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})
type FormData = z.infer<typeof schema>

// Hardcoded demo users — no backend needed
const DEMO_USERS: Record<string, User> = {
  'student@studyai.com': { id: 'u1', name: 'Alex Kim',     email: 'student@studyai.com', role: 'student' },
  'admin@studyai.com':   { id: 'u2', name: 'Admin User',   email: 'admin@studyai.com',   role: 'admin' },
}

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  async function onSubmit({ email, password }: FormData) {
    // Simulate network delay
    await new Promise(r => setTimeout(r, 800))
    const user = DEMO_USERS[email]
    if (!user || password.length < 6) {
      setError('root', { message: 'Invalid email or password. Try student@studyai.com / password123' })
      return
    }
    login(user, `mock-jwt-${user.id}`)
    navigate('/dashboard')
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px',
      background: 'radial-gradient(ellipse at 30% 40%, rgba(91,79,232,0.1) 0%, transparent 60%)',
    }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>
            Study<span style={{ color: 'var(--color-primary-600)' }}>AI</span>
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '15px' }}>Sign in to your account</p>
        </div>

        <Card>
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <Input
              label="Email"
              type="email"
              placeholder="student@studyai.com"
              error={errors.email?.message}
              registration={register('email') as Record<string, unknown>}
            />
            <Input
              label="Password"
              type="password"
              placeholder="password123"
              error={errors.password?.message}
              registration={register('password') as Record<string, unknown>}
            />

            {errors.root && (
              <div style={{
                background: 'var(--color-danger-100)', border: '1px solid var(--color-danger-500)',
                borderRadius: 'var(--radius-md)', padding: '12px', fontSize: '14px', color: 'var(--color-danger-500)',
              }}>
                {errors.root.message}
              </div>
            )}

            <Button type="submit" fullWidth disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>

          <div style={{ marginTop: '20px', padding: '16px', background: 'var(--color-bg)', borderRadius: 'var(--radius-md)', fontSize: '13px', color: 'var(--color-text-muted)' }}>
            <strong style={{ display: 'block', marginBottom: '6px', color: 'var(--color-text)' }}>Demo credentials</strong>
            student@studyai.com / password123<br />
            admin@studyai.com / password123
          </div>
        </Card>
      </div>
    </div>
  )
}
