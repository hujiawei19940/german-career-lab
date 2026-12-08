export type ReviewStatus = 'new' | 'learning' | 'mastered'
export type FavoriteContentType = 'vocabulary' | 'sentence' | 'expression' | 'grammar' | 'technical' | 'interview' | 'sustainability'

export interface VocabularyEntry {
  id: string; german: string; lemma?: string; partOfSpeech?: string; article?: string; plural?: string
  chinese: string; exampleGerman?: string; exampleChinese?: string; level?: string
  sourceModule?: string; sourceLesson?: string; createdAt: string; status: ReviewStatus; reviewCount: number
}
export interface MistakeEntry {
  id: string; sourceModule: string; sourceLesson: string; sourceExercise?: string; question: string; userAnswer: string
  correctAnswer: string; explanation?: string; createdAt: string; status: ReviewStatus; retryCount: number
}
export interface FavoriteEntry {
  id: string; type: FavoriteContentType; german: string; chinese?: string
  sourceModule?: string; sourceLesson?: string; createdAt: string
}
export interface ReviewData { vocabulary: VocabularyEntry[]; mistakes: MistakeEntry[]; favorites: FavoriteEntry[] }
export type VocabularyInput = Omit<VocabularyEntry, 'id' | 'createdAt' | 'status' | 'reviewCount'>
export type MistakeInput = Omit<MistakeEntry, 'id' | 'createdAt' | 'status' | 'retryCount'>
export type FavoriteInput = Omit<FavoriteEntry, 'id' | 'createdAt'>
