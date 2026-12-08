import { useEffect, useMemo, useState } from 'react'
import { GermanSpeechButton } from '../components/GermanSpeechButton'
import { Icon } from '../components/Icon'
import { ReviewContentActions } from '../components/ReviewContentActions'
import { recordMistake } from '../data/reviewStorage'
import {
  getInterviewLesson, interviewLessons, interviewLevels, interviewScenarios, interviewTopics,
} from '../data/interviewTraining'
import type { InterviewExercise, InterviewLevel, InterviewScenario, InterviewTopicId } from '../data/interviewTraining'
import './InterviewTraining.css'

type Progress = { completedLessons: string[]; completedExercises: string[] }
type SearchResult = { kind: 'lesson'; lessonId: string; topicId: InterviewTopicId; level: InterviewLevel; title: string; subtitle: string }
  | { kind: 'scenario'; scenarioId: string; title: string; subtitle: string }
const progressKey = 'german-career-lab-interview-progress-v1'
const blankProgress = (): Progress => ({ completedLessons: [], completedExercises: [] })

function readProgress(): Progress {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(progressKey) ?? '{}')
    if (!stored || typeof stored !== 'object') return blankProgress()
    const value = stored as Record<string, unknown>
    return {
      completedLessons: Array.isArray(value.completedLessons) ? value.completedLessons.filter((item): item is string => typeof item === 'string') : [],
      completedExercises: Array.isArray(value.completedExercises) ? value.completedExercises.filter((item): item is string => typeof item === 'string') : [],
    }
  } catch {
    return blankProgress()
  }
}

export function InterviewTraining() {
  const requestedLessonId = new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('lesson')
  const requestedLesson = interviewLessons.find(item => item.id === requestedLessonId)
  const [level, setLevel] = useState<InterviewLevel>(requestedLesson?.level ?? 'A2')
  const [topicId, setTopicId] = useState<InterviewTopicId>(requestedLesson?.topicId ?? 'selbstvorstellung')
  const [view, setView] = useState<'lessons' | 'simulation'>('lessons')
  const [search, setSearch] = useState('')
  const [scenarioId, setScenarioId] = useState(interviewScenarios[0].id)
  const [progress, setProgress] = useState<Progress>(readProgress)

  useEffect(() => {
    try { localStorage.setItem(progressKey, JSON.stringify(progress)) } catch { /* Keep progress in memory when storage is unavailable. */ }
  }, [progress])

  const lesson = getInterviewLesson(topicId, level)
  const searchResults = useMemo<SearchResult[]>(() => {
    const query = search.trim().toLocaleLowerCase()
    if (!query) return []
    const lessonResults: SearchResult[] = interviewLessons.filter(item => item.level === level && JSON.stringify(item).toLocaleLowerCase().includes(query)).map(item => ({
      kind: 'lesson', lessonId: item.id, topicId: item.topicId, level: item.level, title: item.topic, subtitle: item.topicZh,
    }))
    const scenarioResults: SearchResult[] = interviewScenarios.filter(item => JSON.stringify({ ...item, question: item.question[level], answer: item.answer[level] }).toLocaleLowerCase().includes(query)).map(item => ({
      kind: 'scenario', scenarioId: item.id, title: item.title, subtitle: item.chinese,
    }))
    return [...lessonResults, ...scenarioResults]
  }, [search, level])

  const recordExercise = (id: string) => setProgress(current => current.completedExercises.includes(id) ? current : { ...current, completedExercises: [...current.completedExercises, id] })
  const selectSearchResult = (result: SearchResult) => {
    setSearch('')
    if (result.kind === 'lesson') {
      setView('lessons'); setTopicId(result.topicId); setLevel(result.level)
    } else {
      setView('simulation'); setScenarioId(result.scenarioId)
    }
  }

  return <div className="interview-page">
    <header className="interview-hero">
      <div><span className="section-kicker">VORSTELLUNGSGESPRÄCH · A2–B2</span><h1>Vorstellungsgespräch <span>德语面试训练</span></h1><p>练习自然、清楚地回答常见问题，并在模拟面试中组织自己的德语表达。</p></div>
      <div className="interview-progress"><strong>{progress.completedLessons.length}<small> / {interviewLessons.length}</small></strong><span>主题单元已完成</span><i><b style={{ width: `${Math.min(100, progress.completedLessons.length / interviewLessons.length * 100)}%` }}/></i></div>
    </header>

    <section className="panel interview-controls">
      <div className="interview-view-tabs" aria-label="面试训练模式">
        <button className={view === 'lessons' ? 'active' : ''} onClick={() => { setView('lessons'); setSearch('') }}>主题课程 <small>主题 · 表达 · 练习</small></button>
        <button className={view === 'simulation' ? 'active' : ''} onClick={() => { setView('simulation'); setSearch('') }}>模拟面试 <small>行业场景 · 逐题练习</small></button>
      </div>
      <div className="interview-control-row">
        <div className="interview-level-filter" aria-label="选择德语等级">{interviewLevels.map(item => <button key={item} className={level === item ? 'active' : ''} onClick={() => setLevel(item)}>{item}</button>)}</div>
        {view === 'lessons' && <label className="interview-topic-filter"><span>主题</span><select value={topicId} onChange={event => setTopicId(event.target.value as InterviewTopicId)} aria-label="按面试主题筛选">{interviewTopics.map(item => <option key={item.id} value={item.id}>{item.title} · {item.chinese}</option>)}</select></label>}
        <label className="interview-search"><Icon name="search" size={16}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="搜索德语或中文关键词…" aria-label="搜索面试内容"/>{search && <button type="button" onClick={() => setSearch('')} aria-label="清除搜索">×</button>}</label>
      </div>
    </section>

    {search.trim() ? <section className="panel interview-results">
      <div className="interview-section-heading"><div><span className="section-kicker">SUCHE · 搜索结果</span><h2>{level} · 找到 {searchResults.length} 项</h2></div></div>
      {searchResults.length ? searchResults.map((result, index) => <button className="interview-result" key={`${result.kind}-${result.kind === 'lesson' ? result.lessonId : result.scenarioId}-${index}`} onClick={() => selectSearchResult(result)}>
        <span className="interview-result-type">{result.kind === 'lesson' ? level : 'Praxis'}</span><span><strong>{result.title}</strong><small>{result.subtitle}</small></span><Icon name="chevron" size={15}/>
      </button>) : <p className="interview-empty">没有找到匹配内容。可以试试不同的德语或中文关键词。</p>}
    </section> : view === 'lessons' ? <LessonView lesson={lesson} completed={progress.completedLessons.includes(lesson.id)} completedExercises={progress.completedExercises} onExerciseComplete={recordExercise} onToggleComplete={() => setProgress(current => ({
      ...current,
      completedLessons: current.completedLessons.includes(lesson.id) ? current.completedLessons.filter(id => id !== lesson.id) : [...current.completedLessons, lesson.id],
    }))}/> : <SimulationView key={`${scenarioId}-${level}`} level={level} scenarioId={scenarioId} completedExercises={progress.completedExercises} onScenarioChange={setScenarioId} onComplete={recordExercise}/>}
  </div>
}

function LessonView({ lesson, completed, completedExercises, onExerciseComplete, onToggleComplete }: {
  lesson: ReturnType<typeof getInterviewLesson>; completed: boolean; completedExercises: string[]; onExerciseComplete: (id: string) => void; onToggleComplete: () => void
}) {
  const completedCount = lesson.exercises.filter(item => completedExercises.includes(item.id)).length
  return <>
    <header className="interview-lesson-heading"><div><span className="section-kicker">{lesson.topic.toLocaleUpperCase()} · {lesson.level}</span><h2>{lesson.topic}<small>{lesson.topicZh}</small></h2><ul>{lesson.objectives.map(objective => <li key={objective}>{objective}</li>)}</ul></div><button className={`interview-complete ${completed ? 'done' : ''}`} onClick={onToggleComplete}><Icon name="check" size={15}/>{completed ? '已完成 · 标记未完成' : '标记本单元完成'}</button></header>
    <div className="interview-lesson-grid">
      <main className="interview-primary-column">
        <section className="panel interview-card interview-question-card"><div className="interview-card-heading"><div><span className="section-kicker">HÄUFIGE FRAGE · 常见面试问题</span><h3>听清问题，再组织回答</h3></div><span className="interview-level-pill">{lesson.level}</span></div><div className="interview-question"><strong>{lesson.question.german}</strong><p>{lesson.question.chinese}</p><GermanSpeechButton sentenceId={`interview-${lesson.id}-question`} text={lesson.question.german}/></div><div className="interview-answer"><span className="section-kicker">MUSTERANTWORT · 参考回答</span><strong>{lesson.modelAnswer.german}</strong><p>{lesson.modelAnswer.chinese}</p><GermanSpeechButton sentenceId={`interview-${lesson.id}-answer`} text={lesson.modelAnswer.german}/><ReviewContentActions favorite={{type:'interview',german:lesson.modelAnswer.german,chinese:lesson.modelAnswer.chinese,sourceModule:'vorstellungsgespraech',sourceLesson:lesson.id}}/></div></section>

        <section className="panel interview-card"><div className="interview-card-heading"><div><span className="section-kicker">REDEMITTEL · 实用表达</span><h3>可以灵活使用的句型</h3></div></div><div className="interview-expression-grid">{lesson.expressions.map((item, index) => <article key={`${lesson.id}-expr-${index}`}><div><strong>{item.german}</strong><p>{item.chinese}</p></div><GermanSpeechButton sentenceId={`interview-${lesson.id}-expression-${index}`} text={item.german}/><ReviewContentActions favorite={{type:'expression',german:item.german,chinese:item.chinese,sourceModule:'vorstellungsgespraech',sourceLesson:lesson.id}}/></article>)}</div></section>

        <section className="panel interview-card interview-exercises"><div className="interview-card-heading"><div><span className="section-kicker">ÜBUNGEN · 练习</span><h3>理解并练习回答</h3></div><small>{completedCount}/{lesson.exercises.length} 已记录</small></div>{lesson.exercises.map((exercise, index) => <InterviewExercise key={exercise.id} exercise={exercise} number={index + 1} sourceLesson={lesson.id} completed={completedExercises.includes(exercise.id)} onComplete={() => onExerciseComplete(exercise.id)}/>)}</section>
      </main>

      <aside className="interview-secondary-column">
        <section className="panel interview-card interview-vocabulary"><div className="interview-card-heading"><div><span className="section-kicker">WORTSCHATZ · 核心词汇</span><h3>本主题关键词</h3></div></div>{lesson.vocabulary.map((item, index) => <article key={`${lesson.id}-vocab-${index}`}><div><strong><em>{item.article}</em> {item.german}</strong><small>Plural: {item.plural}</small><p>{item.chinese}</p></div><GermanSpeechButton sentenceId={`interview-${lesson.id}-vocab-${index}`} text={`${item.article} ${item.german}`}/><ReviewContentActions vocabulary={{german:item.german,lemma:item.german,partOfSpeech:'noun',article:item.article,plural:item.plural,chinese:item.chinese,level:lesson.level,sourceModule:'vorstellungsgespraech',sourceLesson:lesson.id}} favorite={{type:'vocabulary',german:`${item.article} ${item.german}`,chinese:item.chinese,sourceModule:'vorstellungsgespraech',sourceLesson:lesson.id}}/></article>)}</section>

        <section className="panel interview-card interview-grammar"><div className="interview-card-heading"><div><span className="section-kicker">SPRACHSTRUKTUR · 语法与句型</span><h3>{lesson.grammar.title}</h3></div></div><p>{lesson.grammar.explanation}</p><p>{lesson.grammar.explanationZh}</p><div className="interview-grammar-example"><strong>{lesson.grammar.example}</strong><span>{lesson.grammar.exampleZh}</span><GermanSpeechButton sentenceId={`interview-${lesson.id}-grammar`} text={lesson.grammar.example}/></div></section>

        <section className="panel interview-card interview-mistake"><div className="interview-card-heading"><div><span className="section-kicker">TYPISCHER FEHLER · 常见错误</span><h3>更自然地表达</h3></div></div><del>{lesson.mistake.wrong}</del><strong>{lesson.mistake.corrected}</strong><p>{lesson.mistake.explanation}</p><GermanSpeechButton sentenceId={`interview-${lesson.id}-correction`} text={lesson.mistake.corrected}/></section>
      </aside>
    </div>
  </>
}

function InterviewExercise({ exercise, number, completed, onComplete, sourceLesson }: { exercise: InterviewExercise; number: number; completed: boolean; onComplete: () => void; sourceLesson: string }) {
  const [choice, setChoice] = useState<number | null>(null)
  const [draft, setDraft] = useState('')
  const [result, setResult] = useState<boolean | null>(null)
  const checkChoice = () => { const correct = choice === exercise.correctIndex; setResult(correct); onComplete(); if (!correct && exercise.kind === 'choice') recordMistake({ sourceModule:'vorstellungsgespraech', sourceLesson, sourceExercise:exercise.id, question:exercise.prompt, userAnswer:choice === null ? '' : exercise.choices?.[choice] ?? '', correctAnswer:exercise.answer, explanation:exercise.explanation }) }
  const reveal = () => { setResult(null); onComplete() }
  return <article className="interview-exercise">
    <div className="interview-exercise-title"><span>{String(number).padStart(2, '0')}</span><strong>{exercise.prompt}</strong>{completed && <small>已记录</small>}</div>
    {exercise.kind === 'choice' ? <div className="interview-exercise-options">{exercise.choices?.map((item, index) => <button key={item} className={`${choice === index ? 'selected' : ''} ${result !== null && index === exercise.correctIndex ? 'correct' : ''}`} onClick={() => { setChoice(index); setResult(null) }}>{item}</button>)}</div> : <textarea value={draft} onChange={event => setDraft(event.target.value)} placeholder="先写下自己的回答，再对照参考表达。" aria-label="练习面试回答"/>}
    <div className="interview-exercise-actions">{exercise.kind === 'choice' && <button disabled={choice === null} onClick={checkChoice}>检查选择</button>}{exercise.kind === 'reflection' && <button disabled={!draft.trim()} onClick={reveal}>对照参考表达</button>}<button className="secondary" onClick={reveal}>查看答案与解释</button></div>
    {(result !== null || (completed && exercise.kind === 'reflection')) && <div className={`interview-exercise-feedback ${result === true ? 'correct' : ''}`} role="status">{result === true ? '选择正确。' : result === false ? '再想一想，参考答案如下。' : '参考答案'} {exercise.explanation}<strong>{exercise.answer}</strong></div>}
    {completed && exercise.kind === 'choice' && result === null && <div className="interview-exercise-feedback" role="status">参考答案：{exercise.answer}<br/>{exercise.explanation}</div>}
  </article>
}

type SimulationQuestion = { question: string; questionZh: string; answer: string; answerZh: string; expressions: { german: string; chinese: string }[] }
function buildSimulationQuestions(scenario: InterviewScenario, level: InterviewLevel): SimulationQuestion[] {
  const scenarioQuestion = scenario.question[level]
  return [
    { question: scenarioQuestion.german, questionZh: scenarioQuestion.chinese, answer: scenario.answer[level].german, answerZh: scenario.answer[level].chinese, expressions: getInterviewLesson('kompetenzen', level).expressions },
    ...scenario.followUpTopicIds.map(topicId => {
      const lesson = getInterviewLesson(topicId, level)
      return { question: lesson.question.german, questionZh: lesson.question.chinese, answer: lesson.modelAnswer.german, answerZh: lesson.modelAnswer.chinese, expressions: lesson.expressions }
    }),
  ]
}

function SimulationView({ level, scenarioId, completedExercises, onScenarioChange, onComplete }: {
  level: InterviewLevel; scenarioId: string; completedExercises: string[]; onScenarioChange: (id: string) => void; onComplete: (id: string) => void
}) {
  const [started, setStarted] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [draft, setDraft] = useState('')
  const [showAnswer, setShowAnswer] = useState(false)
  const [showExpressions, setShowExpressions] = useState(false)
  const scenario = interviewScenarios.find(item => item.id === scenarioId) ?? interviewScenarios[0]
  const questions = buildSimulationQuestions(scenario, level)
  const simulationProgressId = `simulation-${scenario.id}-${level.toLowerCase()}`
  const finished = started && questionIndex >= questions.length
  const current = questions[questionIndex]

  const start = () => { setStarted(true); setQuestionIndex(0); setDraft(''); setShowAnswer(false); setShowExpressions(false) }
  const restart = () => start()
  const next = () => {
    if (questionIndex === questions.length - 1) onComplete(simulationProgressId)
    setQuestionIndex(index => index + 1)
    setDraft(''); setShowAnswer(false); setShowExpressions(false)
  }

  return <section className="panel interview-simulation">
    <div className="interview-card-heading"><div><span className="section-kicker">INTERVIEW-SIMULATION · 模拟面试</span><h2>选择情境，逐题练习</h2></div><span className="interview-level-pill">{level}</span></div>
    {!started && <>
      <p className="interview-simulation-intro">选择一个与你目标岗位相关的场景。系统不会自动评判语法或发音；请先自己回答，再查看参考表达。</p>
      <div className="interview-scenario-grid">{interviewScenarios.map(item => <article key={item.id} className={`interview-scenario-choice ${scenario.id === item.id ? 'active' : ''}`}>
        <button type="button" onClick={() => onScenarioChange(item.id)}><strong>{item.title}</strong><span>{item.chinese}</span><p>{item.context}</p></button><div className="interview-scenario-vocabulary">{item.vocabulary.map((word, index) => <span key={word.german}><small>{word.article} {word.german}</small><GermanSpeechButton sentenceId={`interview-sim-${item.id}-vocab-${index}`} text={`${word.article} ${word.german}`}/></span>)}</div>
      </article>)}</div>
      <button className="interview-primary-action" onClick={start}><Icon name="play" size={14}/>开始模拟面试 · {scenario.title}</button>
      {completedExercises.includes(simulationProgressId) && <span className="interview-sim-done">此场景和等级已完成，可重新练习。</span>}
    </>}
    {started && !finished && current && <>
      <div className="interview-simulation-topline"><strong>{scenario.title}</strong><span>问题 {questionIndex + 1} / {questions.length}</span></div>
      <p className="interview-scenario-context">{scenario.context}</p>
      <article className="interview-sim-question"><span className="section-kicker">FRAGE · 面试问题</span><strong>{current.question}</strong><p>{current.questionZh}</p><GermanSpeechButton sentenceId={`interview-sim-${scenario.id}-${level}-${questionIndex}-q`} text={current.question}/></article>
      <label className="interview-sim-answer"><span>你的回答 · Ihre Antwort</span><textarea value={draft} onChange={event => setDraft(event.target.value)} placeholder="用德语组织自己的回答…"/></label>
      <div className="interview-sim-tools"><button onClick={() => setShowExpressions(value => !value)}>{showExpressions ? '收起' : '查看'}实用表达</button><button onClick={() => setShowAnswer(value => !value)}>{showAnswer ? '隐藏' : '显示'}参考回答</button></div>
      {showExpressions && <div className="interview-sim-revealed">{current.expressions.map((item, index) => <article key={`${questionIndex}-expr-${index}`}><div><strong>{item.german}</strong><span>{item.chinese}</span></div><GermanSpeechButton sentenceId={`interview-sim-${scenario.id}-${level}-${questionIndex}-expr-${index}`} text={item.german}/></article>)}</div>}
      {showAnswer && <article className="interview-sim-model"><span className="section-kicker">MUSTERANTWORT · 参考回答</span><strong>{current.answer}</strong><p>{current.answerZh}</p><GermanSpeechButton sentenceId={`interview-sim-${scenario.id}-${level}-${questionIndex}-answer`} text={current.answer}/></article>}
      <div className="interview-sim-footer"><button className="interview-restart-action" onClick={restart}>重新开始</button><button className="interview-primary-action" onClick={next}>{questionIndex === questions.length - 1 ? '完成模拟面试' : '下一题'} <Icon name="chevron" size={14}/></button></div>
      <small className="interview-no-scoring">你的文本只用于本次练习，不会被自动评分或发送到外部服务。</small>
    </>}
    {finished && <div className="interview-simulation-finished"><span><Icon name="check" size={18}/></span><h3>模拟面试完成</h3><p>你完成了 {questions.length} 道问题。系统没有自动评判回答；可以回想自己的回答，并与各题参考表达比较。</p><div className="interview-sim-footer"><button className="interview-restart-action" onClick={() => setStarted(false)}>选择其他情境</button><button className="interview-primary-action" onClick={restart}>重新开始</button></div></div>}
  </section>
}
