import { useState } from 'react'
import { a1Lessons } from '../data/a1Course'
import { a2Lessons } from '../data/a2Course'
import { b1Lessons } from '../data/b1Course'
import { b2Lessons } from '../data/b2Course'
import { SystematicCoursePage } from './SystematicCoursePage'

export function SelbstlernenCoursePage() {
  const requestedLessonId = new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('lesson') ?? undefined
  const requestedLevel = (['A1','A2','B1','B2'].find(item => requestedLessonId?.startsWith(item.toLocaleLowerCase() + '-')) ?? 'A1') as 'A1' | 'A2' | 'B1' | 'B2'
  const [level, setLevel] = useState<'A1' | 'A2' | 'B1' | 'B2'>(requestedLevel)
  const course = level === 'A1'
    ? { lessons: a1Lessons, title: 'Deutsch von Anfang an', description: '从问候、自我介绍开始，逐步掌握德语基础语法与日常表达。', time: '每课约 20–27 分钟' }
    : level === 'A2'
      ? { lessons: a2Lessons, title: 'Sicherer kommunizieren', description: '扩展日常表达能力，掌握过去时、格变化与常见从句结构。', time: '每课约 25–35 分钟' }
      : level === 'B1'
        ? { lessons: b1Lessons, title: 'Selbstständig kommunizieren', description: '用更复杂的语法结构讲述经历、表达观点，并应对日常与职场交流。', time: '每课约 37–41 分钟' }
        : { lessons: b2Lessons, title: 'Präzise und überzeugend kommunizieren', description: '掌握复杂句式、正式书面表达与专业论证，在职场中清晰而准确地沟通。', time: '每课约 42–48 分钟' }
  return <SystematicCoursePage
    key={level}
    level={level}
    lessons={course.lessons}
    progressStorageKey={'german-career-lab-' + level.toLowerCase() + '-completed-lessons'}
    courseTitle={course.title}
    courseDescription={course.description}
    estimatedTime={course.time}
    initialLessonId={requestedLessonId}
    onSwitchLevel={setLevel}
  />
}
