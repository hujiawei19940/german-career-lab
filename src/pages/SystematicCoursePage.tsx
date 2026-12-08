import { useEffect, useState } from 'react'
import type { LearningLevel } from '../types'
import type { CourseLesson } from '../types/course'
import { CourseLessonView } from '../components/CourseLessonView'
import { Icon } from '../components/Icon'

interface SystematicCoursePageProps {
  level: LearningLevel
  lessons: CourseLesson[]
  progressStorageKey: string
  courseTitle: string
  courseDescription: string
  estimatedTime: string
  onSwitchLevel: (level: 'A1' | 'A2' | 'B1' | 'B2') => void
  initialLessonId?: string
}

function readCompletedLessons(storageKey: string, lessons: CourseLesson[]) {
  if (typeof window === 'undefined') return []
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? '[]')
    if (!Array.isArray(stored)) return []
    return [...new Set(stored.filter((id): id is string => typeof id === 'string' && lessons.some(lesson => lesson.id === id)))]
  } catch {
    return []
  }
}

export function SystematicCoursePage({ level, lessons, progressStorageKey, courseTitle, courseDescription, estimatedTime, onSwitchLevel, initialLessonId }: SystematicCoursePageProps) {
  const initialIndex = initialLessonId ? lessons.findIndex(lesson => lesson.id === initialLessonId) : -1
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number | null>(initialIndex >= 0 ? initialIndex : null)
  const [completedIds, setCompletedIds] = useState<string[]>(() => readCompletedLessons(progressStorageKey, lessons))
  const [checkedExerciseIds, setCheckedExerciseIds] = useState<string[]>([])

  useEffect(() => {
    try { window.localStorage.setItem(progressStorageKey, JSON.stringify(completedIds)) } catch { /* Progress remains available for this session if storage is disabled. */ }
  }, [completedIds, progressStorageKey])

  const openLesson = (index: number) => {
    setCheckedExerciseIds([])
    setSelectedLessonIndex(index)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const markLessonComplete = (lessonId: string) => {
    setCompletedIds(current => current.includes(lessonId) ? current : [...current, lessonId])
  }
  const completedCount = completedIds.length
  const progressPercent = Math.round(completedCount / lessons.length * 100)
  const selectedLesson = selectedLessonIndex === null ? null : lessons[selectedLessonIndex]

  return <div className="systematic-course-shell">
    <div className="course-level-switcher"><span className="section-kicker">DEIN LERNSTAND</span><div role="group" aria-label="切换德语学习等级"><button className={level === 'A1' ? 'course-level-active' : ''} onClick={() => onSwitchLevel('A1')}>A1 <span>基础</span></button><button className={level === 'A2' ? 'course-level-active' : ''} onClick={() => onSwitchLevel('A2')}>A2 <span>进阶</span></button><button className={level === 'B1' ? 'course-level-active' : ''} onClick={() => onSwitchLevel('B1')}>B1 <span>独立</span></button><button className={level === 'B2' ? 'course-level-active' : ''} onClick={() => onSwitchLevel('B2')}>B2 <span>熟练</span></button></div></div>
    {selectedLesson && selectedLessonIndex !== null ? <CourseLessonView
      key={selectedLesson.id}
      lesson={selectedLesson}
      lessonIndex={selectedLessonIndex}
      totalLessons={lessons.length}
      completed={completedIds.includes(selectedLesson.id)}
      checkedExerciseIds={checkedExerciseIds}
      onBack={() => setSelectedLessonIndex(null)}
      onSelectLesson={openLesson}
      onExerciseChecked={(id, checked) => setCheckedExerciseIds(current => checked ? current.includes(id) ? current : [...current, id] : current.filter(item => item !== id))}
      onComplete={() => markLessonComplete(selectedLesson.id)}
    /> : <>
      <div className="a1-course-hero panel"><div className="course-hero-copy"><span className="section-kicker">SYSTEMATISCH DEUTSCH LERNEN</span><h1>{level} · {courseTitle}</h1><p>{courseDescription}</p><div className="course-hero-meta"><span><Icon name="book" size={15}/> {lessons.length} 个循序渐进的单元</span><span><Icon name="clock" size={15}/> {estimatedTime}</span><span className="course-level-pill">CEFR {level}</span></div></div><div className="course-hero-mark" aria-hidden="true"><span>{level}</span><i/><b>DEUTSCH</b></div></div>
      <section className="course-progress-panel panel"><div className="course-progress-heading"><div><span className="section-kicker">DEIN LERNFORTSCHRITT</span><h2>Dein Lernpfad · 学习进度</h2></div><div className="course-progress-count"><strong>{completedCount}</strong><span> / {lessons.length} 课完成</span></div></div><div className="course-progress-track"><span style={{width: progressPercent + '%'}}/></div><div className="course-progress-caption"><span>{progressPercent}% 完成</span><span>{completedCount === lessons.length ? level + ' 课程已完成！' : '下一步：' + (lessons.find(lesson => !completedIds.includes(lesson.id))?.title ?? '继续复习')}</span></div></section>
      <div className="course-lessons-heading"><div><span className="section-kicker">DEINE {level}-REISE</span><h2>课程目录</h2><p>按顺序学习，也可以随时返回复习任何一课。</p></div><div className="course-legend"><span><i className="legend-complete"/> 已完成</span><span><i className="legend-current"/> 继续学习</span></div></div>
      <div className="course-lesson-list">{lessons.map((lesson,index)=>{const completed=completedIds.includes(lesson.id);return <button className={'course-lesson-card panel ' + (completed ? 'course-lesson-done' : '')} key={lesson.id} onClick={()=>openLesson(index)}><span className="course-lesson-index">{completed?<Icon name="check" size={17}/>:String(index+1).padStart(2,'0')}</span><span className="course-lesson-copy"><span className="course-lesson-subtitle">LEKTION {String(index+1).padStart(2,'0')} · {lesson.estimatedMinutes} MIN</span><strong>{lesson.title}</strong><span>{lesson.subtitle}</span></span><span className={'course-lesson-status ' + (completed ? 'status-complete' : '')}>{completed?'已完成':'开始学习'} <Icon name="arrow" size={15}/></span></button>})}</div>
      <div className="course-footer-note"><Icon name="spark" size={16}/><span>学完每一课的语法、词汇和练习，再进入下一步。课程进度只保存在当前浏览器中。</span></div>
    </>}
  </div>
}
