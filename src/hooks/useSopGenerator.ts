import { useState, useRef, useCallback } from 'react'
import type { SopJob, SopStatus, Profile } from '../types'

// ---------------------------------------------------------------------------
// Pure-client mock: simulates a backend that queues SOP generation async.
// In a real app this would hit /api/sop/generate and poll /api/sop/:taskId
// ---------------------------------------------------------------------------

function buildSop(profile: Profile): string {
  const { gpa, ieltsScore, targetCountry, targetDegree, fieldOfStudy } = profile
  return `Dear Admissions Committee,

I am writing to express my strong interest in the ${targetDegree} programme in ${fieldOfStudy} at your esteemed institution in ${targetCountry || 'your country'}.

Throughout my academic journey, I have maintained a GPA of ${gpa ?? '—'} and achieved an IELTS score of ${ieltsScore ?? '—'}, reflecting my commitment to both academic excellence and international communication.

My passion for ${fieldOfStudy} began with [describe a formative experience]. Over the years I have developed strong skills in [relevant technical area], [second skill], and [third skill], and I have applied them in [project or internship context].

I am particularly drawn to your programme because of [specific feature of the programme, e.g., its research focus on X, its industry partnerships, or its faculty expertise in Y]. I believe the curriculum will provide the rigorous foundation and collaborative environment I need to achieve my goal of [professional goal].

Beyond academics, I have demonstrated leadership through [activity or role], and I bring a global perspective shaped by my background in [home country/region context].

I am confident that I will make a meaningful contribution to your programme community, and I look forward to the opportunity to discuss my application further.

Yours sincerely,
[Your Name]`
}

// Simulates a 4-second async job with polling
function simulateJobCycle(
  profile: Profile,
  onUpdate: (job: SopJob) => void
): () => void {
  let cancelled = false

  const taskId = `task_${Date.now()}`
  onUpdate({ taskId, status: 'pending' })

  const timers: ReturnType<typeof setTimeout>[] = []

  // Simulate 4-second generation delay
  timers.push(setTimeout(() => {
    if (cancelled) return
    const content = buildSop(profile)
    onUpdate({ taskId, status: 'complete', content })
  }, 4000))

  return () => {
    cancelled = true
    timers.forEach(clearTimeout)
  }
}

export function useSopGenerator() {
  const [job, setJob] = useState<SopJob | null>(null)
  const cancelRef = useRef<(() => void) | null>(null)

  const generate = useCallback((profile: Profile) => {
    cancelRef.current?.()
    setJob(null)

    const cancel = simulateJobCycle(profile, (updated) => {
      setJob(updated)
    })
    cancelRef.current = cancel
  }, [])

  const reset = useCallback(() => {
    cancelRef.current?.()
    setJob(null)
  }, [])

  const status: SopStatus = job ? job.status : 'idle'

  return { job, status, generate, reset }
}
