import type { FavoriteEntry, FavoriteInput, MistakeEntry, MistakeInput, ReviewData, ReviewStatus, VocabularyEntry, VocabularyInput } from './reviewTypes'

export const REVIEW_STORAGE_KEY = 'german-career-lab-review-data-v1'
const REVIEW_EVENT = 'german-career-lab-review-data-change'
const emptyData = (): ReviewData => ({ vocabulary: [], mistakes: [], favorites: [] })
const newId = () => typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`
const cleanString = (value: unknown) => typeof value === 'string' ? value : ''
const normalized = (value: string) => value.trim().toLocaleLowerCase().replace(/\s+/g, ' ')

export function readReviewData(): ReviewData {
  if (typeof window === 'undefined') return emptyData()
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(REVIEW_STORAGE_KEY) ?? 'null')
    if (!raw || typeof raw !== 'object') return emptyData()
    const value = raw as Record<string, unknown>
    const vocabulary = Array.isArray(value.vocabulary) ? value.vocabulary.filter(item => item && typeof item === 'object').map(item => {
      const entry = item as Record<string, unknown>
      return { id: cleanString(entry.id) || newId(), german: cleanString(entry.german), lemma: cleanString(entry.lemma) || undefined, partOfSpeech: cleanString(entry.partOfSpeech) || undefined, article: cleanString(entry.article) || undefined, plural: cleanString(entry.plural) || undefined, chinese: cleanString(entry.chinese), exampleGerman: cleanString(entry.exampleGerman) || undefined, exampleChinese: cleanString(entry.exampleChinese) || undefined, level: cleanString(entry.level) || undefined, sourceModule: cleanString(entry.sourceModule) || undefined, sourceLesson: cleanString(entry.sourceLesson) || undefined, createdAt: cleanString(entry.createdAt) || new Date().toISOString(), status: (['new', 'learning', 'mastered'].includes(String(entry.status)) ? entry.status : 'new') as ReviewStatus, reviewCount: Number.isFinite(entry.reviewCount) && Number(entry.reviewCount) >= 0 ? Number(entry.reviewCount) : 0 }
    }).filter(item => item.german) : []
    const mistakes = Array.isArray(value.mistakes) ? value.mistakes.filter(item => item && typeof item === 'object').map(item => {
      const entry = item as Record<string, unknown>
      return { id: cleanString(entry.id) || newId(), sourceModule: cleanString(entry.sourceModule), sourceLesson: cleanString(entry.sourceLesson), sourceExercise: cleanString(entry.sourceExercise) || undefined, question: cleanString(entry.question), userAnswer: cleanString(entry.userAnswer), correctAnswer: cleanString(entry.correctAnswer), explanation: cleanString(entry.explanation) || undefined, createdAt: cleanString(entry.createdAt) || new Date().toISOString(), status: (['new', 'learning', 'mastered'].includes(String(entry.status)) ? entry.status : 'new') as ReviewStatus, retryCount: Number.isFinite(entry.retryCount) && Number(entry.retryCount) >= 0 ? Number(entry.retryCount) : 0 }
    }).filter(item => item.question && item.correctAnswer) : []
    const favorites = Array.isArray(value.favorites) ? value.favorites.filter(item => item && typeof item === 'object').map(item => {
      const entry = item as Record<string, unknown>
      return { id: cleanString(entry.id) || newId(), type: cleanString(entry.type) as FavoriteEntry['type'], german: cleanString(entry.german), chinese: cleanString(entry.chinese) || undefined, sourceModule: cleanString(entry.sourceModule) || undefined, sourceLesson: cleanString(entry.sourceLesson) || undefined, createdAt: cleanString(entry.createdAt) || new Date().toISOString() }
    }).filter(item => item.german && ['vocabulary','sentence','expression','grammar','technical','interview','sustainability'].includes(item.type)) : []
    return { vocabulary, mistakes, favorites }
  } catch { return emptyData() }
}

let snapshot = readReviewData()
export function getReviewSnapshot() { return snapshot }
export function subscribeToReview(listener: () => void) {
  if (typeof window === 'undefined') return () => undefined
  window.addEventListener(REVIEW_EVENT, listener)
  window.addEventListener('storage', listener)
  return () => { window.removeEventListener(REVIEW_EVENT, listener); window.removeEventListener('storage', listener) }
}
function commit(next: ReviewData) {
  snapshot = next
  try { window.localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(next)) } catch { /* The in-memory store still works for this session. */ }
  window.dispatchEvent(new Event(REVIEW_EVENT))
}
function refreshFromStorage() { snapshot = readReviewData() }
if (typeof window !== 'undefined') window.addEventListener('storage', refreshFromStorage)

export function addVocabulary(input: VocabularyInput) {
  const key = normalized(input.lemma || input.german)
  const existing = snapshot.vocabulary.find(item => normalized(item.lemma || item.german) === key)
  if (existing) {
    const next = { ...existing, chinese: existing.chinese || input.chinese, article: existing.article || input.article, plural: existing.plural || input.plural, exampleGerman: existing.exampleGerman || input.exampleGerman, exampleChinese: existing.exampleChinese || input.exampleChinese, level: existing.level || input.level, sourceModule: existing.sourceModule || input.sourceModule, sourceLesson: existing.sourceLesson || input.sourceLesson }
    if (JSON.stringify(existing) === JSON.stringify(next)) return existing
    commit({ ...snapshot, vocabulary: snapshot.vocabulary.map(item => item.id === existing.id ? next : item) })
    return next
  }
  const entry: VocabularyEntry = { ...input, id: newId(), createdAt: new Date().toISOString(), status: 'new', reviewCount: 0 }
  commit({ ...snapshot, vocabulary: [entry, ...snapshot.vocabulary] })
  return entry
}
export function updateVocabulary(id: string, updates: Partial<Omit<VocabularyEntry, 'id' | 'createdAt'>>) {
  const edited = snapshot.vocabulary.find(item => item.id === id)
  if (!edited) return
  const nextEdited = { ...edited, ...updates }
  const duplicate = snapshot.vocabulary.find(item => item.id !== id && normalized(item.lemma || item.german) === normalized(nextEdited.lemma || nextEdited.german))
  if (duplicate) {
    const merged = { ...duplicate, ...nextEdited, id: duplicate.id, createdAt: duplicate.createdAt }
    commit({ ...snapshot, vocabulary: snapshot.vocabulary.filter(item => item.id !== id && item.id !== duplicate.id).concat(merged) })
    return
  }
  commit({ ...snapshot, vocabulary: snapshot.vocabulary.map(item => item.id === id ? nextEdited : item) })
}
export function deleteVocabulary(id: string) { commit({ ...snapshot, vocabulary: snapshot.vocabulary.filter(item => item.id !== id) }) }
export function recordVocabularyReview(id: string, result: 'unknown' | 'uncertain' | 'known') {
  const status: ReviewStatus = result === 'known' ? 'mastered' : result === 'uncertain' ? 'learning' : 'new'
  commit({ ...snapshot, vocabulary: snapshot.vocabulary.map(item => item.id === id ? { ...item, status, reviewCount: item.reviewCount + 1 } : item) })
}
export function recordMistake(input: MistakeInput) {
  const existing = snapshot.mistakes.find(item => item.sourceModule === input.sourceModule && item.sourceLesson === input.sourceLesson && item.sourceExercise === input.sourceExercise && normalized(item.question) === normalized(input.question))
  if (existing) {
    const next = { ...existing, userAnswer: input.userAnswer, correctAnswer: input.correctAnswer, explanation: input.explanation, retryCount: existing.retryCount + 1, status: 'learning' as const }
    commit({ ...snapshot, mistakes: snapshot.mistakes.map(item => item.id === existing.id ? next : item) })
    return next
  }
  const entry: MistakeEntry = { ...input, id: newId(), createdAt: new Date().toISOString(), status: 'new', retryCount: 0 }
  commit({ ...snapshot, mistakes: [entry, ...snapshot.mistakes] })
  return entry
}
export function updateMistake(id: string, status: ReviewStatus, retried = false) { commit({ ...snapshot, mistakes: snapshot.mistakes.map(item => item.id === id ? { ...item, status, retryCount: item.retryCount + Number(retried) } : item) }) }
export function deleteMistake(id: string) { commit({ ...snapshot, mistakes: snapshot.mistakes.filter(item => item.id !== id) }) }
export function addFavorite(input: FavoriteInput) {
  const existing = snapshot.favorites.find(item => item.type === input.type && normalized(item.german) === normalized(input.german))
  if (existing) return existing
  const entry: FavoriteEntry = { ...input, id: newId(), createdAt: new Date().toISOString() }
  commit({ ...snapshot, favorites: [entry, ...snapshot.favorites] })
  return entry
}
export function removeFavorite(id: string) { commit({ ...snapshot, favorites: snapshot.favorites.filter(item => item.id !== id) }) }
