import type { LearningLevel } from './index'

export interface CourseVocabularyItem {
  id: string
  german: string
  chinese: string
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'pronoun' | 'phrase'
  article?: 'der' | 'die' | 'das'
  plural?: string
  exampleGerman: string
  exampleChinese: string
}

export interface CourseGrammarSection {
  heading: string
  explanation: string
  formula?: string
  table?: { headers: string[]; rows: string[][] }
  note?: string
}

export interface CourseCommonMistake {
  incorrect: string
  correct: string
  explanation: string
}

interface CourseExerciseBase {
  id: string
  prompt: string
  explanation: string
  answerGerman: string
}

export interface CourseMultipleChoiceExercise extends CourseExerciseBase {
  type: 'multiple-choice'
  choices: string[]
  correctIndex: number
  choiceExplanations: string[]
}

export interface CourseFillBlankExercise extends CourseExerciseBase {
  type: 'fill-blank'
  beforeBlank: string
  afterBlank: string
  acceptedAnswers: string[]
  hint: string
}

export interface CourseSentenceOrderExercise extends CourseExerciseBase {
  type: 'sentence-order'
  tokens: { id: string; text: string }[]
  answerTokenIds: string[]
}

export interface CourseTextAnswerExercise extends CourseExerciseBase {
  type: 'text-answer'
  acceptedAnswers: string[]
  hint: string
}

export type CourseExercise = CourseMultipleChoiceExercise | CourseFillBlankExercise | CourseSentenceOrderExercise | CourseTextAnswerExercise

export interface CourseExampleSentence {
  id: string
  german: string
  chinese: string
  grammarNote: string
}

export interface CourseLesson {
  id: string
  title: string
  subtitle: string
  estimatedMinutes: number
  level: LearningLevel
  goals: { understand: string[]; canDo: string[] }
  grammar: CourseGrammarSection[]
  commonMistakes: CourseCommonMistake[]
  vocabulary: CourseVocabularyItem[]
  examples: CourseExampleSentence[]
  exercises: CourseExercise[]
}

// Compatibility aliases keep existing A1 data and imports stable.
export type A1VocabularyItem = CourseVocabularyItem
export type A1GrammarSection = CourseGrammarSection
export type A1CommonMistake = CourseCommonMistake
export type A1MultipleChoiceExercise = CourseMultipleChoiceExercise
export type A1FillBlankExercise = CourseFillBlankExercise
export type A1SentenceOrderExercise = CourseSentenceOrderExercise
export type A1Exercise = CourseExercise
export type A1ExampleSentence = CourseExampleSentence
export type A1Lesson = CourseLesson
