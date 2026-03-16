export interface SymptomCheck {
  id: string
  userId: string
  symptoms: string
  notes?: string
  aiResponse?: string
  createdAt: number
}

export interface SymptomCheckCreate {
  symptoms: string
  notes?: string
}
