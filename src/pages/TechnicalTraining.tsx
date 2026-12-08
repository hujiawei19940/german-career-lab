import { useEffect, useMemo, useState } from 'react'
import { GermanSpeechButton } from '../components/GermanSpeechButton'
import { Icon } from '../components/Icon'
import { ReviewContentActions } from '../components/ReviewContentActions'
import { recordMistake } from '../data/reviewStorage'
import { technicalLessons, technicalLevels, technicalSections } from '../data/technicalTraining'
import type { TechnicalExercise, TechnicalLevel, TechnicalSectionId } from '../data/technicalTraining'
import './TechnicalTraining.css'

type Progress = { completedLessons: string[]; completedExercises: string[] }
const progressKey = 'german-career-lab-technical-progress-v1'
const emptyProgress = (): Progress => ({ completedLessons: [], completedExercises: [] })

function readProgress(): Progress {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(progressKey) ?? '{}')
    if (!stored || typeof stored !== 'object') return emptyProgress()
    const value = stored as Record<string, unknown>
    return {
      completedLessons: Array.isArray(value.completedLessons) ? value.completedLessons.filter((item): item is string => typeof item === 'string') : [],
      completedExercises: Array.isArray(value.completedExercises) ? value.completedExercises.filter((item): item is string => typeof item === 'string') : [],
    }
  } catch {
    return emptyProgress()
  }
}

export function TechnicalTraining() {
  const requestedLessonId = new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('lesson')
  const requestedLesson = technicalLessons.find(item => item.id === requestedLessonId)
  const [sectionId, setSectionId] = useState<TechnicalSectionId>(requestedLesson?.section ?? 'wortschatz')
  const [level, setLevel] = useState<TechnicalLevel>(requestedLesson?.level ?? 'A2')
  const [search, setSearch] = useState('')
  const [progress, setProgress] = useState<Progress>(readProgress)
  useEffect(() => {
    try { localStorage.setItem(progressKey, JSON.stringify(progress)) } catch { /* Keep progress in memory if storage is unavailable. */ }
  }, [progress])

  const lesson = technicalLessons.find(item => item.section === sectionId && item.level === level)!
  const results = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    if (!query) return []
    return technicalLessons.filter(item => item.level === level && JSON.stringify(item).toLocaleLowerCase().includes(query))
  }, [search, level])
  const completedLessons = progress.completedLessons.length

  const markExercise = (id: string) => setProgress(current => current.completedExercises.includes(id) ? current : { ...current, completedExercises: [...current.completedExercises, id] })
  const selectLesson = (id: string) => {
    const selected = technicalLessons.find(item => item.id === id)
    if (!selected) return
    setSectionId(selected.section)
    setLevel(selected.level)
    setSearch('')
  }

  return <div className="technical-page">
    <header className="technical-hero">
      <div><span className="section-kicker">TECHNISCHES DEUTSCH · A2–B2</span><h1>Technisches Deutsch <span>技术德语训练</span></h1><p>从电动滑板车售后与维修场景出发，练习诊断、记录和技术沟通。</p></div>
      <div className="technical-progress"><strong>{completedLessons}<small> / {technicalLessons.length}</small></strong><span>学习单元已完成</span><i><b style={{ width: `${Math.min(100, completedLessons / technicalLessons.length * 100)}%` }}/></i></div>
    </header>

    <aside className="technical-safety-note"><Icon name="spark" size={15}/><p><strong>Hinweis · 提示：</strong>以下内容用于练习通用技术德语，不是特定品牌的维修程序。具体拆装、测量量程和判断标准请查阅对应型号的维修资料；发现损坏的充电器、线缆或插头时，应停止使用并按车间流程处理。</p></aside>

    <section className="panel technical-controls">
      <nav className="technical-sections" aria-label="技术德语学习板块">{technicalSections.map(item => <button key={item.id} className={sectionId === item.id ? 'active' : ''} onClick={() => { setSectionId(item.id); setSearch('') }}><strong>{item.title}</strong><small>{item.chinese}</small></button>)}</nav>
      <div className="technical-filter-row"><div className="technical-levels" aria-label="选择德语等级">{technicalLevels.map(item => <button key={item} className={level === item ? 'active' : ''} onClick={() => setLevel(item)}>{item}</button>)}</div><label className="technical-search"><Icon name="search" size={16}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="搜索德语或中文内容…" aria-label="搜索技术德语内容"/>{search && <button type="button" onClick={() => setSearch('')} aria-label="清除搜索">×</button>}</label></div>
    </section>

    {search.trim() ? <section className="panel technical-results"><div className="technical-heading"><div><span className="section-kicker">SUCHE · 搜索结果</span><h2>{level} · 找到 {results.length} 个学习单元</h2></div></div>{results.length ? results.map(item => {
      const section = technicalSections.find(entry => entry.id === item.section)!
      return <button className="technical-result" key={item.id} onClick={() => selectLesson(item.id)}><span>{item.level}</span><div><strong>{section.title} · {item.title}</strong><small>{item.scenario.chinese}</small></div><Icon name="chevron" size={15}/></button>
    }) : <p className="technical-empty">没有找到相关内容，请尝试另一个德语或中文关键词。</p>}</section> : <LessonView lesson={lesson} completed={progress.completedLessons.includes(lesson.id)} completedExercises={progress.completedExercises} onExerciseComplete={markExercise} onToggleComplete={() => setProgress(current => ({
      ...current,
      completedLessons: current.completedLessons.includes(lesson.id) ? current.completedLessons.filter(id => id !== lesson.id) : [...current.completedLessons, lesson.id],
    }))}/>}
  </div>
}

function LessonView({ lesson, completed, completedExercises, onExerciseComplete, onToggleComplete }: {
  lesson: (typeof technicalLessons)[number]; completed: boolean; completedExercises: string[]; onExerciseComplete: (id: string) => void; onToggleComplete: () => void
}) {
  const section = technicalSections.find(item => item.id === lesson.section)!
  const exerciseCount = lesson.exercises.filter(item => completedExercises.includes(item.id)).length
  return <>
    <header className="technical-lesson-heading"><div><span className="section-kicker">{section.title.toLocaleUpperCase()} · {lesson.level}</span><h2>{lesson.title}</h2><ul>{lesson.objectives.map(objective => <li key={objective}>{objective}</li>)}</ul></div><button className={`technical-complete ${completed ? 'done' : ''}`} onClick={onToggleComplete}><Icon name="check" size={15}/>{completed ? '已完成 · 标记未完成' : '标记本单元完成'}</button></header>
    <div className="technical-grid">
      <main className="technical-main-column">
        <section className="panel technical-card technical-scenario"><div className="technical-card-heading"><div><span className="section-kicker">ARBEITSSITUATION · 工作场景</span><h3>{lesson.title}</h3></div><span className="technical-level-pill">{lesson.level}</span></div><strong>{lesson.scenario.german}</strong><p>{lesson.scenario.chinese}</p><GermanSpeechButton sentenceId={`technical-${lesson.id}-scenario`} text={lesson.scenario.german}/></section>

        <section className="panel technical-card"><div className="technical-card-heading"><div><span className="section-kicker">BEISPIELSÄTZE · 实用例句</span><h3>在工作中这样表达</h3></div></div><div className="technical-examples">{lesson.examples.map((item, index) => <article key={`${lesson.id}-example-${index}`}><div><strong>{item.german}</strong><p>{item.chinese}</p></div><GermanSpeechButton sentenceId={`technical-${lesson.id}-example-${index}`} text={item.german}/><ReviewContentActions favorite={{type:'sentence',german:item.german,chinese:item.chinese,sourceModule:'technisches-deutsch',sourceLesson:lesson.id}}/></article>)}</div></section>

        <section className="panel technical-card technical-dialogue"><div className="technical-card-heading"><div><span className="section-kicker">WERKSTATTGESPRÄCH · 工作对话</span><h3>技师、客户与同事沟通</h3></div></div>{lesson.dialogue.map((line, index) => <article className={index % 2 ? 'technical-reply' : ''} key={`${lesson.id}-dialog-${index}`}><span>{line.speaker}</span><div><strong>{line.german}</strong><p>{line.chinese}</p></div><GermanSpeechButton sentenceId={`technical-${lesson.id}-dialog-${index}`} text={line.german}/></article>)}</section>

        {lesson.documentation && <section className="panel technical-card technical-documentation"><div className="technical-card-heading"><div><span className="section-kicker">WERKSTATTBERICHT · 维修记录模板</span><h3>{lesson.documentation.title}</h3></div></div><div className="technical-documentation-fields">{lesson.documentation.fields.map((field, index) => <article key={`${lesson.id}-doc-${index}`}><div><strong>{field.label}</strong><span>{field.example}</span><small>{field.chinese}</small></div><GermanSpeechButton sentenceId={`technical-${lesson.id}-doc-${index}`} text={`${field.label}: ${field.example}`}/></article>)}</div></section>}
      </main>

      <aside className="technical-side-column">
        <section className="panel technical-card technical-vocabulary"><div className="technical-card-heading"><div><span className="section-kicker">WORTSCHATZ · 核心词汇</span><h3>本课技术词汇</h3></div></div>{lesson.vocabulary.map((item, index) => <article key={`${lesson.id}-word-${index}`}><div><strong><em>{item.article}</em> {item.german}</strong><small>Plural: {item.plural}</small><p>{item.chinese}</p></div><GermanSpeechButton sentenceId={`technical-${lesson.id}-word-${index}`} text={`${item.article} ${item.german}`}/><ReviewContentActions vocabulary={{german:item.german,lemma:item.german,partOfSpeech:'noun',article:item.article,plural:item.plural,chinese:item.chinese,level:lesson.level,sourceModule:'technisches-deutsch',sourceLesson:lesson.id}} favorite={{type:'vocabulary',german:`${item.article} ${item.german}`,chinese:item.chinese,sourceModule:'technisches-deutsch',sourceLesson:lesson.id}}/></article>)}</section>

        <section className="panel technical-card"><div className="technical-card-heading"><div><span className="section-kicker">REDEMITTEL · 实用表达</span><h3>可直接使用的短语</h3></div></div><div className="technical-expressions">{lesson.expressions.map((item, index) => <article key={`${lesson.id}-phrase-${index}`}><div><strong>{item.german}</strong><p>{item.chinese}</p></div><GermanSpeechButton sentenceId={`technical-${lesson.id}-phrase-${index}`} text={item.german}/><ReviewContentActions favorite={{type:'technical',german:item.german,chinese:item.chinese,sourceModule:'technisches-deutsch',sourceLesson:lesson.id}}/></article>)}</div></section>

        <section className="panel technical-card technical-grammar"><div className="technical-card-heading"><div><span className="section-kicker">GRAMMATIK · 语法与句型</span><h3>{lesson.grammar.title}</h3></div></div><p>{lesson.grammar.german}</p><p>{lesson.grammar.chinese}</p><div className="technical-grammar-example"><strong>{lesson.grammar.example}</strong><span>{lesson.grammar.exampleZh}</span><GermanSpeechButton sentenceId={`technical-${lesson.id}-grammar`} text={lesson.grammar.example}/></div></section>

        <section className="panel technical-card technical-mistakes"><div className="technical-card-heading"><div><span className="section-kicker">TYPISCHE FEHLER · 常见错误</span><h3>改得准确自然</h3></div></div>{lesson.mistakes.map((item, index) => <article key={`${lesson.id}-mistake-${index}`}><del>{item.wrong}</del><strong>{item.correct}</strong><p>{item.explanation}</p><GermanSpeechButton sentenceId={`technical-${lesson.id}-mistake-${index}`} text={item.correct}/></article>)}</section>

        <section className="panel technical-card technical-exercises"><div className="technical-card-heading"><div><span className="section-kicker">ÜBUNGEN · 练习</span><h3>检查并练习记录</h3></div><small>{exerciseCount}/{lesson.exercises.length}</small></div>{lesson.exercises.map((exercise, index) => <TechnicalExercise key={exercise.id} exercise={exercise} number={index + 1} sourceLesson={lesson.id} completed={completedExercises.includes(exercise.id)} onComplete={() => onExerciseComplete(exercise.id)}/>)}</section>
      </aside>
    </div>
  </>
}

function TechnicalExercise({ exercise, number, completed, onComplete, sourceLesson }: { exercise: TechnicalExercise; number: number; completed: boolean; onComplete: () => void; sourceLesson: string }) {
  const [choice, setChoice] = useState<number | null>(null)
  const [draft, setDraft] = useState('')
  const [result, setResult] = useState<boolean | null>(null)
  const reveal = () => { setResult(null); onComplete() }
  const check = () => { const correct = choice === exercise.correctIndex; setResult(correct); onComplete(); if (!correct && exercise.kind === 'choice') recordMistake({ sourceModule:'technisches-deutsch', sourceLesson, sourceExercise:exercise.id, question:exercise.prompt, userAnswer:choice === null ? '' : exercise.choices?.[choice] ?? '', correctAnswer:exercise.answer, explanation:exercise.explanation }) }
  return <article className="technical-exercise"><div className="technical-exercise-title"><span>{String(number).padStart(2, '0')}</span><strong>{exercise.prompt}</strong>{completed && <small>已记录</small>}</div>
    {exercise.kind === 'choice' ? <div className="technical-exercise-choices">{exercise.choices?.map((item, index) => <button key={item} className={`${choice === index ? 'selected' : ''} ${result !== null && index === exercise.correctIndex ? 'correct' : ''}`} onClick={() => { setChoice(index); setResult(null) }}>{item}</button>)}</div> : <textarea value={draft} onChange={event => setDraft(event.target.value)} placeholder="用专业、简洁的德语写下记录…" aria-label="德语维修记录练习"/>}
    <div className="technical-exercise-actions">{exercise.kind === 'choice' && <button disabled={choice === null} onClick={check}>检查选择</button>}{exercise.kind === 'write' && <button disabled={!draft.trim()} onClick={reveal}>对照维修记录</button>}<button className="secondary" onClick={reveal}>查看答案与说明</button></div>
    {(result !== null || (completed && exercise.kind === 'write')) && <div className={`technical-exercise-feedback ${result === true ? 'correct' : ''}`} role="status">{result === true ? '回答正确。' : result === false ? '再核对一下参考答案。' : '参考表达'}<strong>{exercise.answer}</strong><p>{exercise.explanation}</p></div>}
    {completed && exercise.kind === 'choice' && result === null && <div className="technical-exercise-feedback" role="status">参考答案：<strong>{exercise.answer}</strong><p>{exercise.explanation}</p></div>}
  </article>
}
