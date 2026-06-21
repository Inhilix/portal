export interface User {
  id: string
  name: string
  email: string
  role: 'student' | 'admin'
}

export interface Profile {
  gpa: number | null
  ieltsScore: number | null
  targetCountry: string
  targetDegree: string
  fieldOfStudy: string
}

export type SopStatus = 'idle' | 'pending' | 'complete' | 'error'

export interface SopJob {
  taskId: string
  status: SopStatus
  content?: string
}
