export function sourceModuleLink(moduleId?: string, lessonId?: string) {
  if (!moduleId) return '#wiederholung'
  return `#${moduleId}${lessonId ? `?lesson=${encodeURIComponent(lessonId)}` : ''}`
}
