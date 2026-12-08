import { useEffect, useSyncExternalStore } from 'react'
import {
  getGermanSpeechSnapshot,
  speakGermanSentence,
  stopGermanSpeech,
  subscribeToGermanSpeech,
} from '../utils/germanSpeech'
import { Icon } from './Icon'

interface GermanSpeechButtonProps {
  sentenceId: string
  text: string
  size?: 'small' | 'large'
}

export function GermanSpeechButton({ sentenceId, text, size = 'small' }: GermanSpeechButtonProps) {
  const state = useSyncExternalStore(subscribeToGermanSpeech, getGermanSpeechSnapshot, getGermanSpeechSnapshot)
  const isCurrent = state.sentenceId === sentenceId
  const isActive = isCurrent && (state.status === 'playing' || state.status === 'loading')

  useEffect(() => () => {
    const current = getGermanSpeechSnapshot()
    if (current.sentenceId === sentenceId && (current.status === 'playing' || current.status === 'loading')) stopGermanSpeech()
  }, [sentenceId])

  const handleClick = () => {
    if (isActive) stopGermanSpeech()
    else speakGermanSentence(sentenceId, text)
  }

  return <div className={`german-speech-control ${size === 'large' ? 'speech-control-large' : ''}`}>
    <button className={`german-speech-button ${isActive ? 'speech-playing' : ''}`} type="button" onClick={handleClick} aria-label={isActive ? '停止德语播放' : '播放德语句子'} aria-pressed={isActive}>
      {state.status === 'loading' && isCurrent ? <span className="speech-spinner" aria-hidden="true"/> : <Icon name={isActive ? 'stop' : 'volume'} size={size === 'large' ? 18 : 15}/>}
      <span>{isActive ? '停止' : '朗读'}</span>
    </button>
    {isCurrent && state.status === 'error' && <span className="speech-message" role="status">{state.message}</span>}
    {isCurrent && state.status === 'loading' && <span className="speech-message" role="status">正在查找德语语音…</span>}
  </div>
}
