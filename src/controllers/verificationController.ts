import type { VerificationResult, ChatMessage } from '@/models/Verification'
import { analyzeDocumentText, analyzeDocumentImage, chat, type ChatMessageOpenRouter } from './openRouterService'
import { extractTextFromPdf, readFileAsDataUrl, isPdf, isImage, isSupported } from './documentReader'

/** Build canonical string for hashing (deterministic order). */
function canonicalPayload(v: Pick<VerificationResult, 'id' | 'documentName' | 'documentType' | 'status' | 'summary' | 'dateOfVerification' | 'createdAt'>): string {
  return JSON.stringify({
    id: v.id,
    documentName: v.documentName,
    documentType: v.documentType,
    status: v.status,
    summary: v.summary,
    dateOfVerification: v.dateOfVerification,
    createdAt: v.createdAt,
  })
}

/** SHA-256 hex of verification record for integrity / verification history. */
export async function computeVerificationHash(
  v: Pick<VerificationResult, 'id' | 'documentName' | 'documentType' | 'status' | 'summary' | 'dateOfVerification' | 'createdAt'>
): Promise<string> {
  const data = new TextEncoder().encode(canonicalPayload(v))
  const buf = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

const FAKE_INDICATORS = [
  'for demo purposes only',
  'demo purposes only',
  'testing purposes',
  'for testing only',
  'not a real document',
  'sample only',
  'example only',
  'for demo only',
]

function forceNotAuthenticFromSummary(summary: string): boolean {
  const lower = summary.toLowerCase()
  return FAKE_INDICATORS.some((phrase) => lower.includes(phrase))
}

export async function verifyDocument(file: File): Promise<Omit<VerificationResult, 'id' | 'createdAt'>> {
  if (!isSupported(file)) {
    throw new Error('Unsupported file type. Use PDF or image (PNG, JPEG, etc.).')
  }

  let summary: string
  let isAuthentic: boolean
  let reason: string | undefined

  if (isPdf(file)) {
    const text = await extractTextFromPdf(file)
    const analysis = await analyzeDocumentText(text)
    summary = analysis.summary
    isAuthentic = analysis.isAuthentic
    reason = analysis.reason
    if (forceNotAuthenticFromSummary(summary) || forceNotAuthenticFromSummary(text)) {
      isAuthentic = false
      reason = 'Document states it is for demo/testing purposes only — not a real document.'
    }
  } else if (isImage(file)) {
    const dataUrl = await readFileAsDataUrl(file)
    const analysis = await analyzeDocumentImage(dataUrl)
    summary = analysis.summary
    isAuthentic = analysis.isAuthentic
    reason = analysis.reason
    if (forceNotAuthenticFromSummary(summary)) {
      isAuthentic = false
      reason = reason || 'Document indicates demo/testing purposes — not a real document.'
    }
  } else {
    throw new Error('Unsupported file type.')
  }

  const status = isAuthentic ? 'authentic' : 'not_authentic'
  /** This system message is the verification record shown in AI Chat Bot; it records what was verified. */
  const systemContent = `Verification context: Document "${file.name}". Summary: ${summary}. Verdict: ${status}. ${reason || ''}`

  const chatMessages: ChatMessage[] = [
    {
      id: crypto.randomUUID(),
      role: 'system',
      content: systemContent,
      timestamp: Date.now(),
    },
  ]

  return {
    documentName: file.name,
    documentType: file.type,
    status,
    summary,
    dateOfVerification: new Date().toISOString().replace('T', ' ').slice(0, 19),
    chatMessages,
  }
}

export async function sendChatMessage(
  _verificationId: string,
  existingMessages: ChatMessage[],
  userContent: string
): Promise<ChatMessage> {
  const openRouterMessages: ChatMessageOpenRouter[] = existingMessages
    .filter((m) => m.role !== 'system' || m.content.length > 0)
    .map((m) => ({
      role: m.role as 'user' | 'assistant' | 'system',
      content: m.content,
    }))

  openRouterMessages.push({ role: 'user', content: userContent })

  const assistantContent = await chat(openRouterMessages)

  return {
    id: crypto.randomUUID(),
    role: 'assistant',
    content: assistantContent,
    timestamp: Date.now(),
  }
}

export function generateId(): string {
  return crypto.randomUUID()
}
