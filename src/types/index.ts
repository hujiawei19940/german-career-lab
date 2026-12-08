export type LearningLevel = 'A1' | 'A2' | 'B1' | 'B2'

export interface LearningSentence {
  id: string
  german: string
  chinese: string
  level: LearningLevel
  category: string
  tags: string[]
  grammar?: string
  usageExample?: string
  usageTranslation?: string
}

export interface LearningModule {
  id: string
  title: string
  subtitle: string
  description: string
  icon: string
  color: string
  lessons: number
  progress: number
}

export interface ActivityItem {
  title: string
  detail: string
  time: string
  icon: string
  color: string
}
