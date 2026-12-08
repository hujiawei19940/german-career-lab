import { useState } from 'react'
import { useReviewStore } from '../hooks/useReviewStore'
import type { FavoriteContentType, VocabularyInput } from '../data/reviewTypes'

export function ReviewContentActions({ vocabulary, favorite }: { vocabulary?: VocabularyInput; favorite?: { type: FavoriteContentType; german: string; chinese?: string; sourceModule?: string; sourceLesson?: string } }) {
  const { data, addVocabulary, addFavorite } = useReviewStore()
  const [message, setMessage] = useState('')
  const isSaved = !!vocabulary && data.vocabulary.some(item => (item.lemma || item.german).trim().toLocaleLowerCase() === (vocabulary.lemma || vocabulary.german).trim().toLocaleLowerCase())
  const isFavorite = !!favorite && data.favorites.some(item => item.type === favorite.type && item.german.trim().toLocaleLowerCase() === favorite.german.trim().toLocaleLowerCase())
  return <span className="review-content-actions">
    {vocabulary && <button type="button" title="Zum persönlichen Wortschatz hinzufügen" aria-label="Zum Wortschatz hinzufügen" onClick={() => { addVocabulary(vocabulary); setMessage('Im Wortschatz gespeichert') }}>{isSaved ? '✓ Wortschatz' : '+ Wortschatz'}</button>}
    {favorite && <button type="button" title="Zu Favoriten hinzufügen" aria-label="Zu Favoriten hinzufügen" onClick={() => { addFavorite(favorite); setMessage('Zu Favoriten hinzugefügt') }}>{isFavorite ? '★ Favorit' : '☆ Favorit'}</button>}
    {message && <small role="status">{message}</small>}
  </span>
}
