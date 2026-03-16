/** OpenRouter API (free tier): https://openrouter.ai/docs | Keys: https://openrouter.ai/settings/keys | Free: https://openrouter.ai/docs/features/variants/free */
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'
/** Free-tier router: auto-selects free models, supports text + image. */
const CHAT_MODEL_FREE = 'openrouter/free'
const VISION_MODEL_FREE = 'openrouter/free'

export interface ChatMessageOpenRouter {
  role: 'user' | 'assistant' | 'system'
  content: string | Array<{ type: 'text'; text: string } | { type: 'image_url'; image_url: { url: string } }>
}

function getApiKey(): string {
  const key = import.meta.env.VITE_OPENROUTER_API_KEY
  if (!key) throw new Error('VITE_OPENROUTER_API_KEY is not set')
  return key
}

/** Uses OpenRouter free-tier model by default. */
export async function chat(messages: ChatMessageOpenRouter[], model = CHAT_MODEL_FREE): Promise<string> {
  const res = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getApiKey()}`,
    },
    body: JSON.stringify({
      model,
      messages,
      max_tokens: 2048,
      temperature: 0.3,
    }),
  })
  if (!res.ok) {
    const err = await res.text()
    throw new Error(`OpenRouter error: ${res.status} ${err}`)
  }
  const data = await res.json()
  const content = data.choices?.[0]?.message?.content
  if (content == null) throw new Error('No response content from OpenRouter')
  return typeof content === 'string' ? content : content[0]?.text ?? ''
}

export interface DocumentAnalysisResult {
  summary: string
  isAuthentic: boolean
  reason?: string
}

const AUTH_PROMPT = `You are a document verification expert. Analyze the document content (text or image description) and determine if it is AUTHENTIC or NOT AUTHENTIC.

Rules you MUST follow:
- If the document explicitly states any of the following, you MUST answer NOT AUTHENTIC: "FOR DEMO PURPOSES ONLY", "demo purposes only", "testing purposes", "for testing only", "not a real document", "sample only", "example only", "fake", "simulation".
- If there is no such disclaimer and the document appears to be a real certificate, report, or official document, answer AUTHENTIC.
- Reply in this exact JSON format only, no other text:
{"summary":"Brief summary of what the document says (1-3 sentences).","isAuthentic":true or false,"reason":"One sentence explaining why it is authentic or not."}`

export async function analyzeDocumentText(text: string): Promise<DocumentAnalysisResult> {
  const fullPrompt = `${AUTH_PROMPT}\n\nDocument content:\n${text.slice(0, 12000)}`
  const out = await chat([{ role: 'user', content: fullPrompt }])
  return parseAnalysisResponse(out)
}

export async function analyzeDocumentImage(imageDataUrl: string): Promise<DocumentAnalysisResult> {
  const messages: ChatMessageOpenRouter[] = [
    {
      role: 'user',
      content: [
        { type: 'text', text: AUTH_PROMPT + '\n\nAnalyze the document in this image.' },
        { type: 'image_url', image_url: { url: imageDataUrl } },
      ],
    },
  ]
  const out = await chat(messages, VISION_MODEL_FREE)
  return parseAnalysisResponse(out)
}

const SYMPTOM_PROMPT = `You are a helpful health information assistant. The user will describe their symptoms. Give a brief, clear, and non-alarming response. Include: 1) Possible causes or conditions to consider, 2) When to see a doctor (e.g. severe, persistent, or worsening symptoms). Do not diagnose; recommend professional care when appropriate. Keep the response under 400 words.`

export async function analyzeSymptoms(symptoms: string, notes?: string): Promise<string> {
  const text = notes ? `${symptoms}\n\nAdditional notes: ${notes}` : symptoms
  return chat([
    { role: 'system', content: SYMPTOM_PROMPT },
    { role: 'user', content: `Symptoms described:\n${text.slice(0, 3000)}` },
  ])
}

const COURSE_QA_PROMPT = `You are a helpful tutor. Answer the user's question based on the following course/tutorial context. Be concise and accurate. If the context does not contain enough information, say so and give a short general answer.`

export async function answerCourseQuestion(context: string, question: string): Promise<string> {
  return chat([
    { role: 'system', content: COURSE_QA_PROMPT },
    { role: 'user', content: `Context:\n${context.slice(0, 6000)}\n\nQuestion: ${question.slice(0, 1000)}` },
  ])
}

function parseAnalysisResponse(out: string): DocumentAnalysisResult {
  const trimmed = out.trim()
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/)
  if (!jsonMatch) {
    const lower = out.toLowerCase()
    const notAuthentic =
      lower.includes('demo purpose') ||
      lower.includes('testing purpose') ||
      lower.includes('not authentic') ||
      lower.includes('fake') ||
      lower.includes('for demo')
    return {
      summary: trimmed.slice(0, 500),
      isAuthentic: !notAuthentic,
      reason: 'Could not parse structured response; used keyword fallback.',
    }
  }
  try {
    const parsed = JSON.parse(jsonMatch[0]) as {
      summary?: string
      isAuthentic?: boolean
      reason?: string
    }
    return {
      summary: parsed.summary ?? trimmed.slice(0, 500),
      isAuthentic: Boolean(parsed.isAuthentic),
      reason: parsed.reason,
    }
  } catch {
    return {
      summary: trimmed.slice(0, 500),
      isAuthentic: false,
      reason: 'Invalid analysis response.',
    }
  }
}
