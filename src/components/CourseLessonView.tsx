import type { CourseLesson } from '../types/course'
import { CourseExerciseCard } from './CourseExerciseCard'
import { GermanSpeechButton } from './GermanSpeechButton'
import { Icon } from './Icon'

function formulaSentenceExamples(formula: string) {
  return formula.split(/[\n/]/).flatMap(part => part.includes('：') ? part.split('：').slice(1) : [part]).map(part => part.trim()).filter(part => /^[A-ZÄÖÜ][^。]*[.!?]$/.test(part))
}

function grammarSentenceExamples(explanation: string) {
  const sentences = explanation.match(/[A-ZÄÖÜ][A-Za-zÄÖÜäöüß0-9 ,.;:'"!?()/-]*?[.!?]/g) ?? []
  return [...new Set(sentences.map(sentence => sentence.trim()).filter(sentence => sentence.split(/\s+/).length >= 3))]
}

interface CourseLessonViewProps {
  lesson: CourseLesson
  lessonIndex: number
  totalLessons: number
  completed: boolean
  checkedExerciseIds: string[]
  onBack: () => void
  onSelectLesson: (index: number) => void
  onExerciseChecked: (id: string, checked: boolean) => void
  onComplete: () => void
}

export function CourseLessonView({ lesson, lessonIndex, totalLessons, completed, checkedExerciseIds, onBack, onSelectLesson, onExerciseChecked, onComplete }: CourseLessonViewProps) {
  const allExercisesChecked = lesson.exercises.every(exercise => checkedExerciseIds.includes(exercise.id))
  return <div className="a1-lesson-page">
    <button className="back-link" onClick={onBack}><span>←</span> 返回 {lesson.level} 课程</button>
    <div className="a1-lesson-top panel"><div className="lesson-top-copy"><span className="section-kicker">{lesson.level} · LEKTION {String(lessonIndex + 1).padStart(2,'0')}</span><h1>{lesson.title}</h1><p>{lesson.subtitle} <span>·</span> 约 {lesson.estimatedMinutes} 分钟</p></div><div className="lesson-top-count"><strong>{lessonIndex + 1}</strong><span>/ {totalLessons}</span></div></div>
    <nav className="lesson-step-nav" aria-label={`${lesson.level} 课程导航`}>{Array.from({length: totalLessons},(_,index)=><button key={index} className={`lesson-step ${index === lessonIndex ? 'step-current' : ''}`} onClick={() => onSelectLesson(index)} aria-label={`打开第 ${index + 1} 课`}>{index < lessonIndex ? <Icon name="check" size={13}/> : index + 1}</button>)}</nav>

    <section className="lesson-content-section panel"><div className="lesson-section-heading"><span className="lesson-section-icon goal-icon"><Icon name="target" size={17}/></span><div><span className="section-kicker">LERNZIELE</span><h2>Lernziele · 学习目标</h2></div></div><div className="goal-columns"><div><h3>本课将理解</h3><ul>{lesson.goals.understand.map(item=><li key={item}>{item}</li>)}</ul></div><div><h3>本课结束后能够</h3><ul>{lesson.goals.canDo.map(item=><li key={item}>{item}</li>)}</ul></div></div></section>

    <section className="lesson-content-section panel"><div className="lesson-section-heading"><span className="lesson-section-icon grammar-icon"><Icon name="book" size={17}/></span><div><span className="section-kicker">GRAMMATIK</span><h2>Grammatik · 语法</h2></div></div><div className="grammar-sections">{lesson.grammar.map((section,index)=><article className="grammar-block" key={section.heading}><div className="grammar-block-title"><span>{String(index+1).padStart(2,'0')}</span><h3>{section.heading}</h3></div><p>{section.explanation}</p><div className="grammar-example-audio">{grammarSentenceExamples(section.explanation).map((text,exampleIndex)=><GermanSpeechButton key={`${section.heading}-explanation-${exampleIndex}`} sentenceId={`${lesson.id}-grammar-explanation-${index}-${exampleIndex}`} text={text}/>)}</div>{section.formula && <div className="grammar-formula"><span>句型</span><code>{section.formula}</code>{formulaSentenceExamples(section.formula).map((text,index)=><GermanSpeechButton key={`${section.heading}-${index}`} sentenceId={`${lesson.id}-formula-${index}`} text={text}/>)}</div>}{section.table && <div className="grammar-table-wrap"><table className="grammar-table"><thead><tr>{section.table.headers.map(header=><th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row,rowIndex)=><tr key={`${section.heading}-${rowIndex}`}>{row.map((cell,cellIndex)=>{const isGermanSentence=cell.trim().split(/\s+/).length>=3 && /[.!?]$/.test(cell.trim());return <td key={`${cellIndex}-${cell}`}><span>{cell}</span>{isGermanSentence && <GermanSpeechButton sentenceId={`${lesson.id}-grammar-${index}-${rowIndex}-${cellIndex}`} text={cell}/>}</td>})}</tr>)}</tbody></table></div>}{section.note && <div className="grammar-note"><Icon name="spark" size={14}/><span>{section.note}</span></div>}</article>)}</div><div className="common-mistakes"><h3><span>!</span> 常见错误 · Häufige Fehler</h3>{lesson.commonMistakes.map(mistake=><div className="mistake-row" key={mistake.incorrect}><div className="mistake-examples"><del>{mistake.incorrect}</del><strong>{mistake.correct}</strong><GermanSpeechButton sentenceId={`${lesson.id}-mistake-${mistake.correct}`} text={mistake.correct}/></div><p>{mistake.explanation}</p></div>)}</div></section>

    <section className="lesson-content-section panel"><div className="lesson-section-heading"><span className="lesson-section-icon vocab-icon"><Icon name="chat" size={17}/></span><div><span className="section-kicker">WORTSCHATZ</span><h2>Wortschatz · 重点词汇</h2></div><span className="section-count">{lesson.vocabulary.length} 个词条</span></div><div className="vocabulary-grid">{lesson.vocabulary.map(item=>{const spokenWord=item.article ? `${item.article} ${item.german}` : item.german;return <article className="vocabulary-card" key={item.id}><div className="vocab-main"><div><span className="vocab-part">{item.partOfSpeech === 'noun' ? 'NOMEN' : item.partOfSpeech === 'verb' ? 'VERB' : item.partOfSpeech === 'adjective' ? 'ADJEKTIV' : item.partOfSpeech === 'pronoun' ? 'PRONOMEN' : 'AUSDRUCK'}</span><h3>{item.article && <span className={`article-${item.article}`}>{item.article} </span>}{item.german}</h3>{item.plural && item.plural !== '—' && <div className="vocab-plural-line"><span className="vocab-plural">Plural · {item.plural}</span><GermanSpeechButton sentenceId={`${item.id}-plural`} text={item.plural}/></div>}</div><GermanSpeechButton sentenceId={item.id} text={spokenWord}/></div><p className="vocab-translation">{item.chinese}</p><div className="vocab-example"><span>BEISPIEL</span><div className="vocab-example-line"><p>{item.exampleGerman}</p><GermanSpeechButton sentenceId={`${item.id}-example`} text={item.exampleGerman}/></div><small>{item.exampleChinese}</small></div></article>})}</div></section>

    <section className="lesson-content-section panel"><div className="lesson-section-heading"><span className="lesson-section-icon example-icon"><Icon name="spark" size={17}/></span><div><span className="section-kicker">BEISPIELSÄTZE</span><h2>Beispielsätze · 例句</h2></div><span className="section-count">{lesson.examples.length} 句</span></div><div className="example-list">{lesson.examples.map((example,index)=><article className="a1-example-row" key={example.id}><span className="example-number">{String(index+1).padStart(2,'0')}</span><div className="example-copy"><p>{example.german}</p><span>{example.chinese}</span><small>{example.grammarNote}</small></div><GermanSpeechButton sentenceId={example.id} text={example.german}/></article>)}</div></section>

    <section className="lesson-content-section panel exercises-section"><div className="lesson-section-heading"><span className="lesson-section-icon exercise-icon"><Icon name="check" size={17}/></span><div><span className="section-kicker">ÜBUNGEN</span><h2>Übungen · 练习</h2></div><span className="section-count">{checkedExerciseIds.filter(id=>lesson.exercises.some(exercise=>exercise.id===id)).length} / {lesson.exercises.length} 已检查</span></div><p className="exercise-instructions">先独立完成练习，再检查答案；也可以主动查看参考答案和解析。答案在你选择后才会显示。</p><div className="exercise-list">{lesson.exercises.map((exercise,index)=><CourseExerciseCard key={exercise.id} exercise={exercise} number={index+1} onChecked={onExerciseChecked}/>)}</div><div className="lesson-complete-row"><div><strong>{completed ? 'Lektion abgeschlossen · 本课已完成' : '准备好了吗？'}</strong><span>{completed ? '你的学习进度已保存在此浏览器。' : allExercisesChecked ? '所有练习都已检查，可以完成本课。' : `请先检查或查看全部 ${lesson.exercises.length} 道练习的答案。`}</span></div><button className="complete-lesson-button" disabled={!allExercisesChecked || completed} onClick={onComplete}>{completed ? '已完成' : '完成本课'} <Icon name="check" size={15}/></button></div></section>

    <div className="lesson-pagination"><button onClick={()=>onSelectLesson(lessonIndex-1)} disabled={lessonIndex===0}>← 上一课</button><button onClick={()=>onSelectLesson(lessonIndex+1)} disabled={lessonIndex===totalLessons-1}>下一课 →</button></div>
  </div>
}
