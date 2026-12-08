import { useEffect, useMemo, useState } from 'react'
import { careerLessons, careerLevels, careerSections } from '../data/careerJob'
import type { CareerExercise, CareerLevel, CareerLesson, CareerSectionId } from '../data/careerJob'
import { GermanSpeechButton } from '../components/GermanSpeechButton'
import { Icon } from '../components/Icon'
import { ReviewContentActions } from '../components/ReviewContentActions'
import { recordMistake } from '../data/reviewStorage'
import './CareerJobTraining.css'

type Progress = { completedLessons: string[]; completedExercises: string[] }
const progressKey = 'german-career-lab-career-job-progress-v1'
const emptyProgress = (): Progress => ({ completedLessons: [], completedExercises: [] })

function readProgress(): Progress {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(progressKey) ?? '{}')
    if (!stored || typeof stored !== 'object') return emptyProgress()
    const value = stored as Record<string, unknown>
    return {
      completedLessons: Array.isArray(value.completedLessons) ? value.completedLessons.filter((id): id is string => typeof id === 'string') : [],
      completedExercises: Array.isArray(value.completedExercises) ? value.completedExercises.filter((id): id is string => typeof id === 'string') : [],
    }
  } catch {
    return emptyProgress()
  }
}

const sectionLabel: Record<CareerSectionId, string> = {
  stellenanzeigen: 'Stellenanzeigen verstehen', unterlagen: 'Bewerbungsunterlagen', emails: 'Bewerbungs-E-Mails',
}

export function CareerJobTraining() {
  const requestedLessonId = new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('lesson')
  const requestedLesson = careerLessons.find(item => item.id === requestedLessonId)
  const [section, setSection] = useState<CareerSectionId>(requestedLesson?.section ?? 'stellenanzeigen')
  const [level, setLevel] = useState<CareerLevel>(requestedLesson?.level ?? 'A2')
  const [search, setSearch] = useState('')
  const [progress, setProgress] = useState<Progress>(readProgress)
  useEffect(() => {
    try { localStorage.setItem(progressKey, JSON.stringify(progress)) } catch { /* Keep progress in memory if storage is unavailable. */ }
  }, [progress])

  const lesson = careerLessons.find(item => item.section === section && item.level === level)!
  const results = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    if (!query) return []
    return careerLessons.filter(item => item.level === level && JSON.stringify(item).toLocaleLowerCase().includes(query))
  }, [search, level])
  const completedCount = progress.completedLessons.length

  const setExerciseComplete = (id: string) => setProgress(current => ({
    ...current,
    completedExercises: current.completedExercises.includes(id) ? current.completedExercises : [...current.completedExercises, id],
  }))

  const selectLesson = (item: CareerLesson) => {
    setSection(item.section)
    setLevel(item.level)
    setSearch('')
  }

  return <div className="career-job-page">
    <header className="career-job-hero">
      <div className="career-job-hero-copy">
        <span className="section-kicker">BEWERBEN IN DEUTSCHLAND · A2–B2</span>
        <h1>Karriere &amp; Job <span>德国求职训练</span></h1>
        <p>从读懂招聘广告到自信地联系 HR，练习德国求职中真正用得上的德语。</p>
      </div>
      <div className="career-job-progress" aria-label={`已完成 ${completedCount} / ${careerLessons.length} 个学习单元`}>
        <strong>{completedCount}<small> / {careerLessons.length}</small></strong>
        <span>学习单元已完成</span>
        <i><b style={{ width: `${Math.min(100, completedCount / careerLessons.length * 100)}%` }} /></i>
      </div>
    </header>

    <section className="career-job-controls panel">
      <div className="career-job-section-tabs" aria-label="求职学习主题">
        {careerSections.map(item => <button key={item.id} className={section === item.id ? 'active' : ''} onClick={() => { setSection(item.id); setSearch('') }}>
          <strong>{item.title}</strong><small>{item.chinese}</small>
        </button>)}
      </div>
      <div className="career-job-filter-row">
        <div className="career-job-level-filter" aria-label="选择德语等级">
          {careerLevels.map(item => <button key={item} className={level === item ? 'active' : ''} onClick={() => setLevel(item)}>{item}</button>)}
        </div>
        <label className="career-job-search"><Icon name="search" size={16}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="搜索德语或中文内容…" aria-label="搜索求职学习内容"/>{search && <button type="button" onClick={() => setSearch('')} aria-label="清除搜索">×</button>}</label>
      </div>
    </section>

    {search.trim() ? <section className="career-job-search-results panel">
      <div className="career-job-section-heading"><div><span className="section-kicker">SUCHE · 搜索结果</span><h2>找到 {results.length} 个学习单元</h2></div></div>
      {results.length ? <div className="career-job-result-list">{results.map(item => <button key={item.id} onClick={() => selectLesson(item)}>
        <span className="career-job-result-level">{item.level}</span><span><strong>{sectionLabel[item.section]} · {item.title}</strong><small>{item.introZh}</small></span><Icon name="chevron" size={15}/>
      </button>)}</div> : <p className="career-job-empty">没有找到相关内容，请尝试另一个德语或中文关键词。</p>}
    </section> : <LessonView lesson={lesson} completed={progress.completedLessons.includes(lesson.id)} completedExercises={progress.completedExercises} onExerciseComplete={setExerciseComplete} onToggleComplete={() => setProgress(current => ({
      ...current,
      completedLessons: current.completedLessons.includes(lesson.id) ? current.completedLessons.filter(id => id !== lesson.id) : [...current.completedLessons, lesson.id],
    }))}/>}
  </div>
}

function LessonView({ lesson, completed, completedExercises, onExerciseComplete, onToggleComplete }: {
  lesson: CareerLesson; completed: boolean; completedExercises: string[]; onExerciseComplete: (id: string) => void; onToggleComplete: () => void
}) {
  const section = careerSections.find(item => item.id === lesson.section)!
  const doneExercises = lesson.exercises.filter(item => completedExercises.includes(item.id)).length
  return <>
    <div className="career-job-lesson-heading">
      <div><span className="section-kicker">{section.title.toLocaleUpperCase()} · {lesson.level}</span><h2>{lesson.title}</h2><p>{lesson.intro}<br/><span>{lesson.introZh}</span></p></div>
      <button className={`career-job-complete ${completed ? 'done' : ''}`} onClick={onToggleComplete}><Icon name="check" size={15}/>{completed ? '已完成 · 标记未完成' : '标记本单元完成'}</button>
    </div>

    <div className="career-job-content-grid">
      <main className="career-job-main-column">
        <section className="panel career-job-card career-job-sample">
          <div className="career-job-card-heading"><div><span className="section-kicker">ECHTES BEISPIEL · 实用范例</span><h3>{lesson.sampleTitle}</h3></div><span className="career-job-level-pill">{lesson.level}</span></div>
          <div className="career-job-sample-lines">{lesson.sample.map((line, index) => <article key={`${lesson.id}-sample-${index}`}><div><strong>{line.german}</strong><p>{line.chinese}</p></div><GermanSpeechButton sentenceId={`career-job-${lesson.id}-sample-${index}`} text={line.german}/></article>)}</div>
        </section>

        {lesson.groups.map((group, groupIndex) => <section className="panel career-job-card" key={`${lesson.id}-group-${groupIndex}`}>
          <div className="career-job-card-heading"><div><span className="section-kicker">ANALYSE · 内容拆解</span><h3>{group.title}</h3></div></div>
          <div className="career-job-group-items">{group.items.map((item, index) => <article key={`${lesson.id}-group-${groupIndex}-item-${index}`}><strong>{item.german}</strong><p>{item.chinese}</p><GermanSpeechButton sentenceId={`career-job-${lesson.id}-group-${groupIndex}-${index}`} text={item.german}/></article>)}</div>
        </section>)}

        <section className="panel career-job-card">
          <div className="career-job-card-heading"><div><span className="section-kicker">REDMITTEL · 实用表达</span><h3>这样写得清楚、专业</h3></div></div>
          <div className="career-job-example-list">{lesson.phrases.map((item, index) => <article key={`${lesson.id}-phrase-${index}`}><div><strong>{item.german}</strong><p>{item.chinese}</p>{item.note && <small>{item.note}</small>}</div><GermanSpeechButton sentenceId={`career-job-${lesson.id}-phrase-${index}`} text={item.german}/><ReviewContentActions favorite={{type:'expression',german:item.german,chinese:item.chinese,sourceModule:'karriere-job',sourceLesson:lesson.id}}/></article>)}</div>
        </section>

        <section className="panel career-job-card career-job-dialogue">
          <div className="career-job-card-heading"><div><span className="section-kicker">KURZER DIALOG · 情景对话</span><h3>求职者与 HR 的沟通</h3></div></div>
          {lesson.dialogue.map((line, index) => <article className={index % 2 ? 'hr-line' : ''} key={`${lesson.id}-dialogue-${index}`}><span>{line.speaker}</span><div><strong>{line.german}</strong><p>{line.chinese}</p></div><GermanSpeechButton sentenceId={`career-job-${lesson.id}-dialogue-${index}`} text={line.german}/><ReviewContentActions favorite={{type:'sentence',german:line.german,chinese:line.chinese,sourceModule:'karriere-job',sourceLesson:lesson.id}}/></article>)}
        </section>
      </main>

      <aside className="career-job-side-column">
        <section className="panel career-job-card career-job-vocabulary">
          <div className="career-job-card-heading"><div><span className="section-kicker">WORTSCHATZ · 核心词汇</span><h3>求职关键词</h3></div></div>
          {lesson.vocabulary.map((item, index) => <article key={`${lesson.id}-word-${index}`}><div><strong>{item.article && <em>{item.article}</em>} {item.german}</strong><small>{item.plural && `Plural: ${item.plural}`}</small><p>{item.chinese}</p></div><GermanSpeechButton sentenceId={`career-job-${lesson.id}-word-${index}`} text={item.article ? `${item.article} ${item.german}` : item.german}/><ReviewContentActions vocabulary={{german:item.german,lemma:item.german,partOfSpeech:item.article?'noun':'phrase',article:item.article,plural:item.plural,chinese:item.chinese,level:lesson.level,sourceModule:'karriere-job',sourceLesson:lesson.id}} favorite={{type:'vocabulary',german:`${item.article ? item.article+' ' : ''}${item.german}`,chinese:item.chinese,sourceModule:'karriere-job',sourceLesson:lesson.id}}/></article>)}
        </section>

        <section className="panel career-job-card career-job-grammar">
          <div className="career-job-card-heading"><div><span className="section-kicker">GRAMMATIK · 情境语法</span><h3>{lesson.grammar.title}</h3></div></div>
          <p>{lesson.grammar.explanation}</p><p>{lesson.grammar.explanationZh}</p>
          <div className="career-job-grammar-example"><strong>{lesson.grammar.example}</strong><span>{lesson.grammar.exampleZh}</span><GermanSpeechButton sentenceId={`career-job-${lesson.id}-grammar`} text={lesson.grammar.example}/><ReviewContentActions favorite={{type:'grammar',german:lesson.grammar.example,chinese:lesson.grammar.exampleZh,sourceModule:'karriere-job',sourceLesson:lesson.id}}/></div>
        </section>

        <section className="panel career-job-card career-job-mistakes">
          <div className="career-job-card-heading"><div><span className="section-kicker">TYPISCHE FEHLER · 常见错误</span><h3>检查并改进</h3></div></div>
          {lesson.mistakes.map((item, index) => <article key={`${lesson.id}-mistake-${index}`}><del>{item.wrong}</del><strong>{item.right}</strong><p>{item.explanation}</p><GermanSpeechButton sentenceId={`career-job-${lesson.id}-mistake-${index}`} text={item.right}/></article>)}
        </section>

        <section className="panel career-job-card career-job-exercises">
          <div className="career-job-card-heading"><div><span className="section-kicker">ÜBUNGEN · 练一练</span><h3>检查理解</h3></div><small>{doneExercises}/{lesson.exercises.length}</small></div>
          {lesson.exercises.map((exercise, index) => <ExerciseCard key={exercise.id} exercise={exercise} number={index + 1} sourceLesson={lesson.id} completed={completedExercises.includes(exercise.id)} onComplete={() => onExerciseComplete(exercise.id)}/>)}
        </section>
      </aside>
    </div>
  </>
}

function ExerciseCard({ exercise, number, completed, onComplete, sourceLesson }: { exercise: CareerExercise; number: number; completed: boolean; onComplete: () => void; sourceLesson: string }) {
  const [choice, setChoice] = useState<number | null>(null)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState<boolean | null>(null)
  const check = () => {
    const correct = exercise.kind === 'choice'
      ? choice === exercise.correctIndex
      : Boolean(exercise.accepted?.some(item => item.trim().toLocaleLowerCase() === answer.trim().toLocaleLowerCase()))
    setFeedback(correct)
    onComplete()
    if (!correct) recordMistake({ sourceModule:'karriere-job', sourceLesson, sourceExercise:exercise.id, question:exercise.prompt, userAnswer:exercise.kind === 'choice' ? (choice === null ? '' : exercise.choices?.[choice] ?? '') : answer, correctAnswer:exercise.answer, explanation:exercise.explanation })
  }
  const reveal = () => { setFeedback(null); onComplete() }
  return <article className="career-job-exercise">
    <div className="career-job-exercise-prompt"><span>{String(number).padStart(2, '0')}</span><strong>{exercise.prompt}</strong>{completed && <small>已记录</small>}</div>
    {exercise.kind === 'choice' ? <div className="career-job-exercise-choices">{exercise.choices?.map((item, index) => <button type="button" key={item} className={`${choice === index ? 'selected' : ''} ${feedback !== null && index === exercise.correctIndex ? 'correct' : ''}`} onClick={() => { setChoice(index); setFeedback(null) }}>{item}</button>)}</div> : <input className="career-job-answer" value={answer} onChange={event => { setAnswer(event.target.value); setFeedback(null) }} placeholder="输入德语答案…" aria-label="德语练习答案"/>}
    <div className="career-job-exercise-actions"><button type="button" disabled={exercise.kind === 'choice' ? choice === null : !answer.trim()} onClick={check}>检查答案</button><button type="button" onClick={reveal}>查看答案</button></div>
    {feedback !== null && <p className={`career-job-exercise-feedback ${feedback ? 'correct' : ''}`} role="status">{feedback ? '回答正确。' : '再试试看。'} {exercise.explanation}<br/><strong>参考答案：{exercise.answer}</strong></p>}
    {feedback === null && completed && <p className="career-job-exercise-feedback" role="status">参考答案：{exercise.answer}<br/>{exercise.explanation}</p>}
  </article>
}
