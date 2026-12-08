import { useState } from 'react'
import type { CourseExercise } from '../types/course'
import { GermanSpeechButton } from './GermanSpeechButton'
import { Icon } from './Icon'
import { recordMistake } from '../data/reviewStorage'

interface CourseExerciseCardProps { exercise: CourseExercise; onChecked: (id: string, checked: boolean) => void; number: number; sourceLesson: string; sourceModule?: string }

export function CourseExerciseCard({ exercise, onChecked, number, sourceLesson, sourceModule = 'selbstlernen' }: CourseExerciseCardProps) {
  const [choice, setChoice] = useState<number | null>(null)
  const [fill, setFill] = useState('')
  const [textAnswer, setTextAnswer] = useState('')
  const [ordered, setOrdered] = useState<string[]>([])
  const [checked, setChecked] = useState(false)
  const [correct, setCorrect] = useState<boolean | null>(null)

  const hasResponse = exercise.type === 'multiple-choice' ? choice !== null
    : exercise.type === 'fill-blank' ? fill.trim().length > 0
      : exercise.type === 'sentence-order' ? ordered.length === exercise.tokens.length : textAnswer.trim().length > 0

  const checkAnswer = () => {
    if (!hasResponse) return
    let answerIsCorrect = false
    if (exercise.type === 'multiple-choice') answerIsCorrect = choice === exercise.correctIndex
    else if (exercise.type === 'fill-blank') answerIsCorrect = exercise.acceptedAnswers.some(answer => answer.toLocaleLowerCase() === fill.trim().toLocaleLowerCase())
    else if (exercise.type === 'sentence-order') answerIsCorrect = ordered.length === exercise.answerTokenIds.length && ordered.every((token, index) => token === exercise.answerTokenIds[index])
    else answerIsCorrect = exercise.acceptedAnswers.some(answer => answer.trim().toLocaleLowerCase() === textAnswer.trim().toLocaleLowerCase())
    setCorrect(answerIsCorrect)
    setChecked(true)
    onChecked(exercise.id, true)
    if (!answerIsCorrect) {
      const userAnswer = exercise.type === 'multiple-choice' ? (choice === null ? '' : exercise.choices[choice])
        : exercise.type === 'fill-blank' ? `${exercise.beforeBlank}${fill}${exercise.afterBlank}`
          : exercise.type === 'sentence-order' ? ordered.map(id => exercise.tokens.find(token => token.id === id)?.text ?? '').join(' ')
            : textAnswer
      recordMistake({ sourceModule, sourceLesson, sourceExercise: exercise.id, question: exercise.prompt, userAnswer, correctAnswer: exercise.answerGerman, explanation: exercise.explanation })
    }
  }

  const revealSolution = () => {
    setCorrect(null)
    setChecked(true)
    onChecked(exercise.id, true)
  }

  const removeToken = (tokenId: string) => { setOrdered(items => items.filter(id => id !== tokenId)); setChecked(false); setCorrect(null); onChecked(exercise.id, false) }
  const addToken = (tokenId: string) => { setOrdered(items => [...items, tokenId]); setChecked(false); setCorrect(null); onChecked(exercise.id, false) }

  return <article className="a1-exercise-card">
    <div className="exercise-title"><span className="exercise-number">{String(number).padStart(2, '0')}</span><div><span className="exercise-type">{exercise.type === 'multiple-choice' ? '选择题' : exercise.type === 'fill-blank' ? '填空题' : exercise.type === 'sentence-order' ? '语序练习' : '书面作答'}</span><p>{exercise.prompt}</p></div></div>
    {exercise.type === 'multiple-choice' && <div className="exercise-choices">{exercise.choices.map((option, index) => <button key={option} className={`exercise-choice ${choice === index ? 'choice-selected' : ''} ${checked && index === exercise.correctIndex ? 'choice-correct' : ''} ${checked && choice === index && !correct ? 'choice-incorrect' : ''}`} onClick={() => { setChoice(index); setChecked(false); setCorrect(null); onChecked(exercise.id, false) }}><span className="choice-marker">{String.fromCharCode(65 + index)}</span>{option}{checked && index === exercise.correctIndex && <Icon name="check" size={15}/>}</button>)}</div>}
    {exercise.type === 'fill-blank' && <div className="fill-exercise"><span>{exercise.beforeBlank}</span><input value={fill} onChange={(event) => { setFill(event.target.value); setChecked(false); setCorrect(null); onChecked(exercise.id, false) }} aria-label="填写德语答案" autoComplete="off"/><span>{exercise.afterBlank}</span><small>提示：{exercise.hint}</small></div>}
    {exercise.type === 'text-answer' && <div className="fill-exercise"><input value={textAnswer} onChange={(event) => { setTextAnswer(event.target.value); setChecked(false); setCorrect(null); onChecked(exercise.id, false) }} aria-label="填写改写或纠错后的德语句子" autoComplete="off"/><small>提示：{exercise.hint}</small></div>}
    {exercise.type === 'sentence-order' && <div className="order-exercise"><div className="ordered-tokens" aria-label="你排好的句子">{ordered.length ? ordered.map((tokenId, index) => { const token = exercise.tokens.find(item => item.id === tokenId)!; return <button key={`${tokenId}-${index}`} onClick={() => removeToken(tokenId)} title="点击移除此词">{token.text}</button> }) : <span className="order-placeholder">点击下方词语，按正确顺序排列句子</span>}</div><div className="available-tokens">{exercise.tokens.filter(token => !ordered.includes(token.id)).map(token => <button key={token.id} onClick={() => addToken(token.id)}>{token.text}</button>)}</div></div>}
    <div className="exercise-actions"><button className="check-answer" onClick={checkAnswer} disabled={!hasResponse}>检查答案 <Icon name="check" size={14}/></button><button className="reveal-answer" onClick={revealSolution}>查看答案与解析</button></div>
    {checked && <div className={`exercise-feedback ${correct === true ? 'feedback-correct' : correct === false ? 'feedback-incorrect' : 'feedback-revealed'}`} role="status"><strong>{correct === true ? '回答正确！' : correct === false ? '再试试看，参考下面的答案。' : '已显示参考答案。'}</strong><p>{exercise.explanation}</p>{exercise.type === 'multiple-choice' && <ul className="choice-feedback-list">{exercise.choices.map((option,index)=><li className={index === exercise.correctIndex ? 'feedback-option-correct' : ''} key={option}><span>{index === exercise.correctIndex ? '✓' : '·'}</span><span>{option} — {exercise.choiceExplanations[index]}</span></li>)}</ul>}<div className="exercise-solution"><span>参考答案</span><strong>{exercise.answerGerman}</strong><GermanSpeechButton sentenceId={`${exercise.id}-solution`} text={exercise.answerGerman}/></div></div>}
    {exercise.type === 'sentence-order' && <span className="exercise-note">词语可以按任意顺序选择；点击已选词语可移除。</span>}
  </article>
}
