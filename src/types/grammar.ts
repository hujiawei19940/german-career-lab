import type { CourseExampleSentence, CourseExercise, CourseCommonMistake } from './course'
export type GrammarLevel = 'A1' | 'A2' | 'B1' | 'B2'
export interface GrammarTopic {
  id: string; level: GrammarLevel; title: string; titleZh: string; category: string
  objective: string; explanationDe: string; explanationZh: string; formula: string
  tables?: { title: string; headers: string[]; rows: string[][] }[]
  examples: CourseExampleSentence[]; mistakes: CourseCommonMistake[]
  practical: { context: string; german: string; chinese: string }[]
  exercises: CourseExercise[]
}
