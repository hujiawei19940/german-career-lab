export type GermanSpeechStatus = 'idle' | 'loading' | 'playing' | 'error'

export interface GermanSpeechSnapshot {
  sentenceId: string | null
  status: GermanSpeechStatus
  message: string | null
}

interface SpeechRequest {
  sentenceId: string
  text: string
  token: number
}

const idleSnapshot: GermanSpeechSnapshot = { sentenceId: null, status: 'idle', message: null }
let snapshot = idleSnapshot
let requestToken = 0
let pendingRequest: SpeechRequest | null = null
let voicesTimeout: ReturnType<typeof setTimeout> | null = null
let voicesListenerInstalled = false
const subscribers = new Set<() => void>()

function publish(next: GermanSpeechSnapshot) {
  snapshot = next
  subscribers.forEach((subscriber) => subscriber())
}

export function getGermanSpeechSnapshot() {
  return snapshot
}

export function subscribeToGermanSpeech(subscriber: () => void) {
  subscribers.add(subscriber)
  return () => subscribers.delete(subscriber)
}

export function isGermanSpeechSupported() {
  return typeof window !== 'undefined'
    && 'speechSynthesis' in window
    && typeof SpeechSynthesisUtterance !== 'undefined'
}

function clearVoiceWait() {
  if (voicesTimeout) clearTimeout(voicesTimeout)
  voicesTimeout = null
  pendingRequest = null
}

function findGermanVoice(voices: SpeechSynthesisVoice[]) {
  const normalized = (voice: SpeechSynthesisVoice) => voice.lang.toLowerCase().replace('_', '-')
  return voices.find((voice) => normalized(voice) === 'de-de')
    ?? voices.find((voice) => normalized(voice).startsWith('de-'))
    ?? voices.find((voice) => normalized(voice) === 'de')
}

function fail(request: SpeechRequest, message: string) {
  if (request.token !== requestToken) return
  clearVoiceWait()
  publish({ sentenceId: request.sentenceId, status: 'error', message })
}

function startWithVoice(request: SpeechRequest, voice: SpeechSynthesisVoice) {
  if (request.token !== requestToken) return
  clearVoiceWait()
  try {
    const utterance = new SpeechSynthesisUtterance(request.text)
    utterance.lang = 'de-DE'
    utterance.voice = voice
    utterance.onstart = () => {
      if (request.token === requestToken) publish({ sentenceId: request.sentenceId, status: 'playing', message: null })
    }
    utterance.onend = () => {
      if (request.token === requestToken) {
              publish(idleSnapshot)
      }
    }
    utterance.onerror = (event) => {
      if (request.token !== requestToken || event.error === 'canceled' || event.error === 'interrupted') return
      const message = event.error === 'not-allowed'
        ? '浏览器阻止了语音播放，请再次点击播放。'
        : '语音播放失败，请稍后重试。'
      fail(request, message)
    }
    publish({ sentenceId: request.sentenceId, status: 'playing', message: null })
    window.speechSynthesis.speak(utterance)
  } catch {
    fail(request, '无法启动语音播放，请稍后重试。')
  }
}

function installVoicesListener() {
  if (voicesListenerInstalled || typeof window === 'undefined') return
  voicesListenerInstalled = true
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    const request = pendingRequest
    if (!request || request.token !== requestToken) return
    let voices: SpeechSynthesisVoice[]
    try {
      voices = window.speechSynthesis.getVoices()
    } catch {
      fail(request, '无法读取浏览器的德语语音。')
      return
    }
    const voice = findGermanVoice(voices)
    if (voice) startWithVoice(request, voice)
    else if (voices.length > 0) fail(request, '此浏览器没有可用的德语语音，请安装 de-DE 语音后重试。')
  })
}

export function stopGermanSpeech() {
  requestToken += 1
  clearVoiceWait()
  if (isGermanSpeechSupported()) {
    try { window.speechSynthesis.cancel() } catch { /* The browser may already have stopped playback. */ }
  }
  publish(idleSnapshot)
}

export function speakGermanSentence(sentenceId: string, text: string) {
  stopGermanSpeech()
  if (!isGermanSpeechSupported()) {
    publish({ sentenceId, status: 'error', message: '当前浏览器不支持德语语音播放。' })
    return
  }

  const request: SpeechRequest = { sentenceId, text, token: requestToken }
  let voices: SpeechSynthesisVoice[]
  try {
    voices = window.speechSynthesis.getVoices()
  } catch {
    fail(request, '无法读取浏览器的德语语音。')
    return
  }

  const voice = findGermanVoice(voices)
  if (voice) {
    startWithVoice(request, voice)
    return
  }
  if (voices.length > 0) {
    fail(request, '此浏览器没有可用的德语语音，请安装 de-DE 语音后重试。')
    return
  }

  pendingRequest = request
  publish({ sentenceId, status: 'loading', message: null })
  installVoicesListener()
  // Recheck after attaching the shared listener in case voices loaded between getVoices() and registration.
  try {
    const newlyLoadedVoices = window.speechSynthesis.getVoices()
    const newlyLoadedGermanVoice = findGermanVoice(newlyLoadedVoices)
    if (newlyLoadedGermanVoice) {
      startWithVoice(request, newlyLoadedGermanVoice)
      return
    }
    if (newlyLoadedVoices.length > 0) {
      fail(request, '此浏览器没有可用的德语语音，请安装 de-DE 语音后重试。')
      return
    }
  } catch {
    fail(request, '无法读取浏览器的德语语音。')
    return
  }
  if (pendingRequest?.token === request.token) {
    voicesTimeout = setTimeout(() => {
      if (pendingRequest?.token === request.token) {
        fail(request, '未找到可用的德语语音，请检查浏览器的语音设置。')
      }
    }, 1800)
  }
}
