import type { ActivityItem, LearningModule } from '../types'

export const modules: LearningModule[] = [
  { id: 'alltagsdeutsch', title: 'Alltagsdeutsch', subtitle: '德语日常', description: '在真实生活场景中自信表达。', icon: 'chat', color: 'blue', lessons: 24, progress: 68 },
  { id: 'selbstlernen', title: 'Selbstlernen', subtitle: '自主学习', description: '循序渐进，建立扎实的德语基础。', icon: 'book', color: 'violet', lessons: 30, progress: 42 },
  { id: 'karriere-job', title: 'Karriere & Job', subtitle: '职业与工作', description: '掌握职场沟通与求职必备表达。', icon: 'briefcase', color: 'amber', lessons: 16, progress: 35 },
  { id: 'vorstellungsgespraech', title: 'Vorstellungsgespräch', subtitle: '求职面试', description: '有条理地介绍自己，回答面试问题。', icon: 'users', color: 'rose', lessons: 12, progress: 20 },
  { id: 'technisches-deutsch', title: 'Technisches Deutsch', subtitle: '技术德语', description: '用专业德语讨论流程、产品与技术。', icon: 'settings', color: 'teal', lessons: 20, progress: 55 },
  { id: 'nachhaltigkeit', title: 'Nachhaltigkeit', subtitle: '可持续发展', description: '学习环境、能源与可持续生活主题。', icon: 'leaf', color: 'green', lessons: 14, progress: 30 },
  { id: 'wiederholung', title: 'Wiederholung', subtitle: '复习巩固', description: '通过间隔复习巩固已学词汇与语法。', icon: 'repeat', color: 'slate', lessons: 10, progress: 76 },
]

export const activities: ActivityItem[] = [
  { title: 'Alltagsdeutsch', detail: '第 8 课 · 在咖啡馆点餐', time: '今天 · 09:42', icon: 'chat', color: 'blue' },
  { title: 'Wortschatz训练', detail: '复习了 18 个词汇', time: '昨天 · 18:16', icon: 'book', color: 'violet' },
  { title: 'Technisches Deutsch', detail: '第 3 课 · 描述工作流程', time: '昨天 · 11:05', icon: 'settings', color: 'teal' },
]
