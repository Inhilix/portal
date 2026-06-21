import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Card, Button, Input, Select, Badge } from '../components/ui'
import { PageShell } from '../components/layout'

const STORAGE_KEY = 'studyai-profile-l4'

const schema = z.object({
  gpa:           z.string().refine(v => !isNaN(Number(v)) && Number(v) >= 0 && Number(v) <= 4, 'Enter 0–4'),
  ieltsScore:    z.string().refine(v => !isNaN(Number(v)) && Number(v) >= 0 && Number(v) <= 9, 'Enter 0–9'),
  fieldOfStudy:  z.string().min(2, 'Required'),
  targetCountry: z.string().min(1, 'Select a country'),
  targetDegree:  z.string().min(1, 'Select a degree'),
})
type FormData = z.infer<typeof schema>

const COUNTRIES = ['Finland', 'UK', 'Australia', 'Germany', 'Canada', 'Lithuania', 'Netherlands', 'Sweden']
const DEGREES   = ["Bachelor's", "Master's", 'PhD']

function computeStrength(data: Partial<Record<string, unknown>>): number {
  let score = 0
  const gpa = Number(data.gpa)
  if (!isNaN(gpa) && gpa > 0) score += Math.round((gpa / 4) * 40)
  const ielts = Number(data.ieltsScore)
  if (!isNaN(ielts) && ielts > 0) score += Math.round((ielts / 9) * 30)
  if (data.fieldOfStudy && String(data.fieldOfStudy).length > 1) score += 15
  if (data.targetCountry) score += 8
  if (data.targetDegree)  score += 7
  return Math.min(score, 100)
}

export default function ProfilePage() {
  const [saved, setSaved] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: (() => {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') } catch { return {} }
    })(),
  })

  const watchedValues = watch()
  const strength = computeStrength(watchedValues)

  const strengthColor = strength >= 70 ? 'var(--color-success-500)' : strength >= 40 ? 'var(--color-warning-500)' : 'var(--color-danger-500)'
  const strengthLabel = strength >= 70 ? 'Strong' : strength >= 40 ? 'Moderate' : 'Needs work'

  function onSubmit(data: FormData) {
    const coerced = { ...data, gpa: Number(data.gpa), ieltsScore: Number(data.ieltsScore) }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(coerced))
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <PageShell>
      <div style={{ marginBottom: '32px' }}>
        <Badge color="primary" style={{ marginBottom: '12px' }}>My Profile</Badge>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Academic Profile</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>Your details are used to score your profile and match universities.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '24px', alignItems: 'start' }}>
        <Card>
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <Input label="GPA (0–4.0)" type="number" placeholder="3.6" error={errors.gpa?.message} registration={register('gpa') as Record<string, unknown>} />
              <Input label="IELTS Score (0–9)" type="number" placeholder="7.0" error={errors.ieltsScore?.message} registration={register('ieltsScore') as Record<string, unknown>} />
            </div>
            <Input label="Field of Study" placeholder="Computer Science" error={errors.fieldOfStudy?.message} registration={register('fieldOfStudy') as Record<string, unknown>} />
            <Select
              label="Target Country"
              error={errors.targetCountry?.message}
              registration={register('targetCountry') as Record<string, unknown>}
              options={[{ value: '', label: 'Select a country' }, ...COUNTRIES.map(c => ({ value: c, label: c }))]}
            />
            <Select
              label="Target Degree"
              error={errors.targetDegree?.message}
              registration={register('targetDegree') as Record<string, unknown>}
              options={[{ value: '', label: 'Select a degree' }, ...DEGREES.map(d => ({ value: d, label: d }))]}
            />
            <Button type="submit" fullWidth>
              {saved ? '✓ Saved!' : 'Save Profile'}
            </Button>
          </form>
        </Card>

        {/* Score sidebar */}
        <Card style={{ textAlign: 'center', position: 'sticky', top: '80px' }}>
          <div style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted)', marginBottom: '16px' }}>Profile Strength</div>

          <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 16px' }}>
            <svg viewBox="0 0 120 120" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-border)" strokeWidth="8" />
              <circle cx="60" cy="60" r="50" fill="none" stroke={strengthColor} strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 50}`}
                strokeDashoffset={`${2 * Math.PI * 50 * (1 - strength / 100)}`}
                style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.3s' }}
              />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 800, lineHeight: 1 }}>{strength}</span>
              <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>/100</span>
            </div>
          </div>

          <div style={{ display: 'inline-block', padding: '4px 14px', borderRadius: 'var(--radius-full)', background: `${strengthColor}20`, color: strengthColor, fontSize: '13px', fontWeight: 600 }}>
            {strengthLabel}
          </div>
        </Card>
      </div>

      <style>{`@media(max-width:640px){.profile-grid{grid-template-columns:1fr!important}}`}</style>
    </PageShell>
  )
}
