import { useSyncExternalStore } from 'react'
import { addFavorite, addVocabulary, deleteMistake, deleteVocabulary, getReviewSnapshot, recordMistake, recordVocabularyReview, removeFavorite, subscribeToReview, updateMistake, updateVocabulary } from '../data/reviewStorage'

export function useReviewStore() {
  const data = useSyncExternalStore(subscribeToReview, getReviewSnapshot, getReviewSnapshot)
  return { data, addVocabulary, updateVocabulary, deleteVocabulary, recordVocabularyReview, recordMistake, updateMistake, deleteMistake, addFavorite, removeFavorite }
}
