export interface Course {
  id: string
  title: string
  description: string
  photoUrl?: string
  createdAt: number
}

export interface Tutorial {
  id: string
  courseId: string
  title: string
  content: string
  order: number
  createdAt: number
}

export type CourseQASource = 'ai' | 'manual'

export interface CourseQA {
  id: string
  courseId: string
  tutorialId?: string
  question: string
  answer: string
  source: CourseQASource
  createdAt: number
}

export interface CourseCreate {
  title: string
  description: string
  photoUrl?: string
}

export interface TutorialCreate {
  courseId: string
  title: string
  content: string
  order: number
}

export interface CourseQACreate {
  courseId: string
  tutorialId?: string
  question: string
  answer: string
  source: CourseQASource
}
