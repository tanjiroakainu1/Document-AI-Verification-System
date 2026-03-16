<template>
  <div class="global-chatbot">
    <Transition name="panel">
      <div v-if="open" class="chat-panel card">
        <div class="chat-panel-header">
          <h2 class="text-lg font-semibold text-candy-ink">AI Assistant</h2>
          <p class="text-xs text-candy-inkMuted">Ask anything about Document Verification &amp; AI Symptom Checker</p>
          <button type="button" aria-label="Close chat" class="close-btn" @click="open = false">×</button>
        </div>
        <div ref="messagesEl" class="chat-messages">
          <div
            v-for="m in messages"
            :key="m.id"
            class="message"
            :class="m.role === 'user' ? 'message-user' : 'message-assistant'"
          >
            <span class="message-label">{{ m.role === 'user' ? 'You' : 'AI' }}:</span>
            <span class="message-content">{{ m.content }}</span>
          </div>
          <div v-if="sending" class="message message-assistant">
            <span class="message-label">AI:</span>
            <span class="message-content">Thinking…</span>
          </div>
        </div>
        <form @submit.prevent="send" class="chat-form">
          <input
            v-model="input"
            type="text"
            placeholder="Type a message…"
            class="input-field flex-1"
            :disabled="sending"
          />
          <button type="submit" :disabled="!input.trim() || sending" class="btn-primary flex-shrink-0">
            Send
          </button>
        </form>
      </div>
    </Transition>
    <button
      type="button"
      aria-label="Open AI chat"
      class="chat-toggle"
      @click="open = !open"
    >
      <span class="chat-toggle-icon">💬</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { chat } from '@/controllers/openRouterService'
import type { ChatMessageOpenRouter } from '@/controllers/openRouterService'

const open = ref(false)
const input = ref('')
const sending = ref(false)
const messagesEl = ref<HTMLElement | null>(null)

interface ChatMsg {
  id: string
  role: 'user' | 'assistant'
  content: string
}

const messages = ref<ChatMsg[]>([])

const SYSTEM_PROMPT = `You are the AI assistant for the Document Verification & AI Symptom Checker system. You can be asked anything; you are especially helpful about this system's scope and how it works.

SYSTEM SCOPE & WHAT IT DOES:
- Document verification: Users verify documents (PDF or images) using AI to determine if each document is authentic or not. Clients upload a document to get an authenticity result, a summary, and a verification hash. They can view verification history and use an AI chat tied to each verification record. Staff and Admin can view all verifications and history.
- AI Symptom Checker: Users describe symptoms and get AI-powered health insights (informational only; not a substitute for professional medical advice). Non-users can try the symptom checker on the home page without logging in; logged-in clients can save and manage their symptom checks.
- Courses & tutorials: Public courses are shown on the home page for non-users (browse only). Admins manage photo courses and tutorials; clients and staff can open courses, view tutorials, and use AI Q&A about course content.
- Features: document upload (PDF/images), AI authenticity check, verification history with SHA-256 hashes, AI symptom checker (home page for guests, saved checks for clients), courses and tutorials with AI Q&A, per-verification AI chat, and this global AI assistant for general and system questions.

When asked about the system, explain the scope above clearly and concisely. Help with: document verification, symptom checker, courses, verification history and hashes, and general questions. Keep answers friendly and to the point.`

async function send() {
  const text = input.value.trim()
  if (!text || sending.value) return
  input.value = ''
  const userMsg: ChatMsg = { id: crypto.randomUUID(), role: 'user', content: text }
  messages.value = [...messages.value, userMsg]
  sending.value = true
  await scrollToBottom()
  try {
    const apiMessages: ChatMessageOpenRouter[] = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.value.map((m) => ({ role: m.role, content: m.content })),
    ]
    const reply = await chat(apiMessages)
    const assistantMsg: ChatMsg = { id: crypto.randomUUID(), role: 'assistant', content: reply }
    messages.value = [...messages.value, assistantMsg]
  } catch (e) {
    const errMsg: ChatMsg = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: 'Sorry, I couldn’t respond. Please check your connection and try again.',
    }
    messages.value = [...messages.value, errMsg]
  } finally {
    sending.value = false
    await nextTick()
    await scrollToBottom()
  }
}

async function scrollToBottom() {
  await nextTick()
  if (messagesEl.value) messagesEl.value.scrollTop = messagesEl.value.scrollHeight
}

watch(open, (isOpen) => {
  if (isOpen) nextTick(() => scrollToBottom())
})
</script>

<style scoped>
.global-chatbot {
  position: fixed;
  bottom: max(1.5rem, env(safe-area-inset-bottom));
  right: max(1rem, env(safe-area-inset-right));
  left: auto;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}

.chat-panel {
  width: 380px;
  max-width: min(calc(100vw - 2rem), calc(100vw - env(safe-area-inset-left) - env(safe-area-inset-right) - 1rem));
  max-height: min(480px, 85vh);
  min-height: 280px;
  display: flex;
  flex-direction: column;
  padding: 0;
}

@media (max-width: 420px) {
  .global-chatbot {
    left: max(0.5rem, env(safe-area-inset-left));
    right: max(0.5rem, env(safe-area-inset-right));
  }
  .chat-panel {
    width: 100%;
    max-width: 100%;
    max-height: 80vh;
  }
}

.chat-panel-header {
  padding: 1rem 1.25rem;
  border-bottom: 2px solid #fbcfe8;
  position: relative;
  flex-shrink: 0;
}

.close-btn {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  line-height: 1;
  color: #9d174d;
  background: transparent;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: background 0.2s;
}

.close-btn:hover {
  background: #fce7f3;
}

.chat-messages {
  flex: 1;
  min-height: 200px;
  max-height: 320px;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.message {
  padding: 0.5rem 0.75rem;
  border-radius: 0.75rem;
  font-size: 0.875rem;
  line-height: 1.4;
}

.message-label {
  font-weight: 600;
  margin-right: 0.25rem;
}

.message-user {
  align-self: flex-end;
  max-width: 85%;
  background: #fce7f3;
  border: 2px solid #fbcfe8;
  color: #831555;
}

.message-assistant {
  align-self: flex-start;
  max-width: 90%;
  background: #ffffff;
  border: 2px solid #fbcfe8;
  color: #831555;
  box-shadow: 0 1px 3px rgba(236, 72, 153, 0.08);
}

.chat-form {
  display: flex;
  gap: 0.5rem;
  padding: 1rem;
  border-top: 2px solid #fbcfe8;
  flex-shrink: 0;
}

.chat-toggle {
  width: 3.5rem;
  height: 3.5rem;
  min-width: 44px;
  min-height: 44px;
  border-radius: 50%;
  background: #ec4899;
  color: white;
  border: 2px solid #fbcfe8;
  box-shadow: 0 4px 14px rgba(236, 72, 153, 0.35);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s, box-shadow 0.2s;
}

.chat-toggle:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 18px rgba(236, 72, 153, 0.45);
}

.chat-toggle-icon {
  font-size: 1.5rem;
}

.panel-enter-active,
.panel-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.panel-enter-from,
.panel-leave-to {
  opacity: 0;
  transform: translateY(0.5rem);
}
</style>
