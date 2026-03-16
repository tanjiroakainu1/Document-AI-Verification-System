export type VerificationStatus = 'authentic' | 'not_authentic' | 'pending'

export interface VerificationResult {
  id: string
  documentName: string
  documentType: string
  status: VerificationStatus
  summary: string
  dateOfVerification: string
  chatMessages: ChatMessage[]
  createdAt: number
  /** SHA-256 hex of canonical verification payload for integrity check */
  verificationHash?: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: number
}

export interface VerificationCreate {
  documentName: string
  documentType: string
  fileContent?: string
  fileBase64?: string
  mimeType?: string
}
