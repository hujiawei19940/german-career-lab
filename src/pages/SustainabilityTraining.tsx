import { useEffect, useMemo, useState } from 'react'
import { GermanSpeechButton } from '../components/GermanSpeechButton'
import { Icon } from '../components/Icon'
import { ReviewContentActions } from '../components/ReviewContentActions'
import { recordMistake } from '../data/reviewStorage'
import { sustainabilityLessons, sustainabilityLevels, sustainabilitySections } from '../data/sustainabilityTraining'
import type { SustainabilityExercise, SustainabilityLevel, SustainabilitySectionId } from '../data/sustainabilityTraining'
import './SustainabilityTraining.css'

type Progress = { completedLessons: string[]; completedExercises: string[] }
const progressKey = 'german-career-lab-sustainability-progress-v1'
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
  } catch { return emptyProgress() }
}

export function SustainabilityTraining() {
  const requestedLessonId = new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('lesson')
  const requestedLesson = sustainabilityLessons.find(item => item.id === requestedLessonId)
  const [sectionId, setSectionId] = useState<SustainabilitySectionId>(requestedLesson?.section ?? 'klima')
  const [level, setLevel] = useState<SustainabilityLevel>(requestedLesson?.level ?? 'A2')
  const [search, setSearch] = useState('')
  const [progress, setProgress] = useState<Progress>(readProgress)
  useEffect(() => { try { localStorage.setItem(progressKey, JSON.stringify(progress)) } catch { /* Keep progress in memory if storage is unavailable. */ } }, [progress])
  const lesson = sustainabilityLessons.find(item => item.section === sectionId && item.level === level)!
  const results = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    if (!query) return []
    return sustainabilityLessons.filter(item => item.level === level && JSON.stringify(item).toLocaleLowerCase().includes(query))
  }, [search, level])
  const selectLesson = (id: string) => {
    const selected = sustainabilityLessons.find(item => item.id === id)
    if (selected) { setSectionId(selected.section); setLevel(selected.level); setSearch('') }
  }
  const markExercise = (id: string) => setProgress(current => current.completedExercises.includes(id) ? current : { ...current, completedExercises: [...current.completedExercises, id] })
  return <div className="sustain-page">
    <header className="sustain-hero"><div><span className="sustain-kicker">NACHHALTIGKEIT · A2–B2</span><h1>Nachhaltigkeit <span>可持续发展与碳核算</span></h1><p>用德语讨论气候、碳盘查、生命周期评价、能源转型和企业可持续发展。</p></div><div className="sustain-progress"><strong>{progress.completedLessons.length}<small> / {sustainabilityLessons.length}</small></strong><span>学习单元已完成</span><i><b style={{ width: `${Math.min(100, progress.completedLessons.length / sustainabilityLessons.length * 100)}%` }}/></i></div></header>
    <aside className="sustain-note"><Icon name="spark" size={15}/><p><strong>Fachlicher Hinweis · 专业说明：</strong>课程解释用于语言学习。Scope 分类、LCA 方法和报告要求应结合适用框架、研究目标及组织边界判断。课程不替代 GHG Protocol、ISO 14040/14044 或适用法律文本，也不提供法规合规结论。文中的报告数字仅为练习示例，不是排放因子。</p></aside>
    <section className="panel sustain-controls"><nav className="sustain-sections" aria-label="Nachhaltigkeit主题筛选">{sustainabilitySections.map(item => <button key={item.id} className={sectionId === item.id ? 'active' : ''} onClick={() => { setSectionId(item.id); setSearch('') }}><strong>{item.title}</strong><small>{item.chinese}</small></button>)}</nav><div className="sustain-filter-row"><div className="sustain-levels" aria-label="CEFR等级筛选">{sustainabilityLevels.map(item => <button key={item} className={level === item ? 'active' : ''} onClick={() => setLevel(item)}>{item}</button>)}</div><label className="sustain-search"><Icon name="search" size={16}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="搜索德语或中文内容…" aria-label="搜索 Nachhaltigkeit 内容"/>{search && <button type="button" onClick={() => setSearch('')} aria-label="清除搜索">×</button>}</label></div></section>
    {search.trim() ? <section className="panel sustain-results"><div className="sustain-section-label">SUCHE · 搜索结果</div><h2>{level} · 找到 {results.length} 个学习单元</h2>{results.length ? results.map(item => { const section = sustainabilitySections.find(entry => entry.id === item.section)!; return <button className="sustain-result" key={item.id} onClick={() => selectLesson(item.id)}><span>{item.level}</span><div><strong>{section.title} · {item.title}</strong><small>{item.scenario.chinese}</small></div><Icon name="chevron" size={15}/></button> }) : <p className="sustain-empty">没有找到相关内容，请尝试另一个德语或中文关键词。</p>}</section> : <LessonView lesson={lesson} completed={progress.completedLessons.includes(lesson.id)} completedExercises={progress.completedExercises} onExerciseComplete={markExercise} onToggleComplete={() => setProgress(current => ({ ...current, completedLessons: current.completedLessons.includes(lesson.id) ? current.completedLessons.filter(id => id !== lesson.id) : [...current.completedLessons, lesson.id] }))}/>}
  </div>
}

function LessonView({ lesson, completed, completedExercises, onExerciseComplete, onToggleComplete }: { lesson: (typeof sustainabilityLessons)[number]; completed: boolean; completedExercises: string[]; onExerciseComplete: (id: string) => void; onToggleComplete: () => void }) {
 const section = sustainabilitySections.find(item => item.id === lesson.section)!
 return <>
  <header className="sustain-lesson-heading"><div><span className="sustain-kicker">{section.title.toLocaleUpperCase()} · {lesson.level}</span><h2>{lesson.title}</h2><ul>{lesson.objectives.map(objective => <li key={objective}>{objective}</li>)}</ul></div><button className={`sustain-complete ${completed ? 'done' : ''}`} onClick={onToggleComplete}><Icon name="check" size={15}/>{completed ? '已完成 · 标记未完成' : '标记本单元完成'}</button></header>
  <div className="sustain-grid"><main className="sustain-main">
   <section className="panel sustain-card sustain-scenario"><div className="sustain-card-head"><div><span className="sustain-section-label">ARBEITSSITUATION · 工作场景</span><h3>{lesson.title}</h3></div><span className="sustain-pill">{lesson.level}</span></div><strong>{lesson.scenario.german}</strong><p>{lesson.scenario.chinese}</p><GermanSpeechButton sentenceId={`sustain-${lesson.id}-scenario`} text={lesson.scenario.german}/></section>
   <section className="panel sustain-card"><div className="sustain-card-head"><div><span className="sustain-section-label">BEISPIELSÄTZE · 实用例句</span><h3>专业表达示例</h3></div></div>{lesson.examples.map((item, index) => <article className="sustain-line" key={index}><div><strong>{item.german}</strong><p>{item.chinese}</p></div><GermanSpeechButton sentenceId={`sustain-${lesson.id}-example-${index}`} text={item.german}/><ReviewContentActions favorite={{type:'sustainability',german:item.german,chinese:item.chinese,sourceModule:'nachhaltigkeit',sourceLesson:lesson.id}}/></article>)}</section>
   <section className="panel sustain-card"><div className="sustain-card-head"><div><span className="sustain-section-label">DIALOG · 工作对话</span><h3>团队讨论</h3></div></div>{lesson.dialogue.map((line, index) => <article className={`sustain-dialog-line ${index % 2 ? 'reply' : ''}`} key={index}><span>{line.speaker}</span><div><strong>{line.german}</strong><p>{line.chinese}</p></div><GermanSpeechButton sentenceId={`sustain-${lesson.id}-dialog-${index}`} text={line.german}/></article>)}</section>
   <section className="panel sustain-card sustain-writing"><div className="sustain-card-head"><div><span className="sustain-section-label">SCHREIBTRAINING · 写作练习</span><h3>练习专业说明或报告文字</h3></div></div><p>先用德语写出自己的版本，再查看参考表达并比较信息结构。系统不会自动评估语法。</p>{lesson.exercises.filter(item => item.kind === 'write').map(exercise => <SustainExercise key={exercise.id} exercise={exercise} sourceLesson={lesson.id} completed={completedExercises.includes(exercise.id)} onComplete={() => onExerciseComplete(exercise.id)}/>)}</section>
  </main><aside className="sustain-side">
   <section className="panel sustain-card"><div className="sustain-card-head"><div><span className="sustain-section-label">WORTSCHATZ · 核心词汇</span><h3>专业词汇</h3></div></div>{lesson.vocabulary.map((item,index) => <article className="sustain-word" key={index}><div><strong><em>{item.article}</em> {item.german}</strong><small>Plural: {item.plural}</small><p>{item.chinese}</p></div><GermanSpeechButton sentenceId={`sustain-${lesson.id}-word-${index}`} text={`${item.article} ${item.german}`}/><ReviewContentActions vocabulary={{german:item.german,lemma:item.german,partOfSpeech:'noun',article:item.article,plural:item.plural,chinese:item.chinese,level:lesson.level,sourceModule:'nachhaltigkeit',sourceLesson:lesson.id}} favorite={{type:'vocabulary',german:`${item.article} ${item.german}`,chinese:item.chinese,sourceModule:'nachhaltigkeit',sourceLesson:lesson.id}}/></article>)}</section>
   <section className="panel sustain-card"><div className="sustain-card-head"><div><span className="sustain-section-label">REDEMITTEL · 实用表达</span><h3>工作中可以这样说</h3></div></div>{lesson.expressions.map((item,index) => <article className="sustain-line" key={index}><div><strong>{item.german}</strong><p>{item.chinese}</p></div><GermanSpeechButton sentenceId={`sustain-${lesson.id}-expression-${index}`} text={item.german}/><ReviewContentActions favorite={{type:'sustainability',german:item.german,chinese:item.chinese,sourceModule:'nachhaltigkeit',sourceLesson:lesson.id}}/></article>)}</section>
   <section className="panel sustain-card sustain-grammar"><div className="sustain-card-head"><div><span className="sustain-section-label">GRAMMATIK · 语法句型</span><h3>{lesson.grammar.title}</h3></div></div><p>{lesson.grammar.german}</p><p>{lesson.grammar.chinese}</p><div className="sustain-grammar-example"><strong>{lesson.grammar.example}</strong><span>{lesson.grammar.exampleZh}</span><GermanSpeechButton sentenceId={`sustain-${lesson.id}-grammar`} text={lesson.grammar.example}/><ReviewContentActions favorite={{type:'grammar',german:lesson.grammar.example,chinese:lesson.grammar.exampleZh,sourceModule:'nachhaltigkeit',sourceLesson:lesson.id}}/></div></section>
   <section className="panel sustain-card sustain-mistakes"><div className="sustain-card-head"><div><span className="sustain-section-label">TYPISCHE FEHLER · 常见错误</span><h3>更准确地表达</h3></div></div>{lesson.mistakes.map((item,index) => <article className="sustain-mistake" key={index}><del>{item.wrong}</del><strong>{item.correct}</strong><p>{item.explanation}</p><GermanSpeechButton sentenceId={`sustain-${lesson.id}-mistake-${index}`} text={item.correct}/></article>)}</section>
   <section className="panel sustain-card sustain-exercises"><div className="sustain-card-head"><div><span className="sustain-section-label">ÜBUNGEN · 练习</span><h3>理解检查</h3></div><small>{completedExercises.filter(id => lesson.exercises.some(item => item.id === id)).length}/{lesson.exercises.length}</small></div>{lesson.exercises.filter(item => item.kind === 'choice').map(exercise => <SustainExercise key={exercise.id} exercise={exercise} sourceLesson={lesson.id} completed={completedExercises.includes(exercise.id)} onComplete={() => onExerciseComplete(exercise.id)}/>)}</section>
  </aside></div>
 </>
}

function SustainExercise({ exercise, completed, onComplete, sourceLesson }: { exercise: SustainabilityExercise; completed: boolean; onComplete: () => void; sourceLesson: string }) {
 const [choice, setChoice] = useState<number | null>(null)
 const [draft, setDraft] = useState('')
 const [feedback, setFeedback] = useState<boolean | null>(null)
 const showAnswer = () => { setFeedback(null); onComplete() }
 const check = () => { if (exercise.kind !== 'choice' || choice === null) return; const correct = choice === exercise.correctIndex; setFeedback(correct); onComplete(); if (!correct) recordMistake({ sourceModule:'nachhaltigkeit', sourceLesson, sourceExercise:exercise.id, question:exercise.prompt, userAnswer:exercise.choices?.[choice] ?? '', correctAnswer:exercise.answer, explanation:exercise.explanation }) }
 return <article className="sustain-exercise"><strong className="sustain-prompt">{exercise.prompt}</strong>{exercise.kind === 'choice' ? <div className="sustain-choices">{exercise.choices.map((option,index) => <button key={option} className={`${choice === index ? 'selected' : ''} ${feedback !== null && index === exercise.correctIndex ? 'correct' : ''}`} onClick={() => { setChoice(index); setFeedback(null) }}>{option}</button>)}</div> : <textarea value={draft} onChange={event => setDraft(event.target.value)} placeholder="用专业、简洁的德语写下你的版本…" aria-label="德语可持续发展写作练习"/>}<div className="sustain-actions">{exercise.kind === 'choice' ? <button disabled={choice === null} onClick={check}>检查选择</button> : <button disabled={!draft.trim()} onClick={showAnswer}>对照参考表达</button>}<button className="secondary" onClick={showAnswer}>查看答案与说明</button></div>{(feedback !== null || completed) && <div className={`sustain-feedback ${feedback === true ? 'correct' : ''}`} role="status">{feedback === true ? '回答正确。' : feedback === false ? '请核对参考答案。' : '参考表达'}<strong>{exercise.answer}</strong><p>{exercise.explanation}</p></div>}</article>
}
