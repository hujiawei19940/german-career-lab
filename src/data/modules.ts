import type { ActivityItem, LearningModule } from '../types'

export const modules: LearningModule[] = [
  { id: 'alltagsdeutsch', title: 'Alltagsdeutsch', subtitle: '德语日常', description: '在真实生活场景中自信表达。', icon: 'chat', color: 'blue', lessons: 24, progress: 68 },
  { id: 'selbstlernen', title: 'Selbstlernen', subtitle: '自主学习', description: '循序渐进，建立扎实的德语基础。', icon: 'book', color: 'violet', lessons: 30, progress: 42 },
  { id: 'karriere-job', title: 'Karriere & Job', subtitle: '职业与工作', description: '读懂招聘广告，准备求职材料并联系 HR。', icon: 'briefcase', color: 'amber', lessons: 9, progress: 0 },
  { id: 'vorstellungsgespraech', title: 'Vorstellungsgespräch', subtitle: '求职面试', description: '练习常见问题，组织回答并模拟真实面试。', icon: 'users', color: 'rose', lessons: 30, progress: 0 },
  { id: 'technisches-deutsch', title: 'Technisches Deutsch', subtitle: '技术德语', description: '练习电动滑板车售后、诊断、维修和技术记录。', icon: 'settings', color: 'teal', lessons: 15, progress: 0 },
  { id: 'nachhaltigkeit', title: 'Nachhaltigkeit', subtitle: '可持续发展', description: '用德语讨论气候、碳核算、生命周期评价与企业可持续发展。', icon: 'leaf', color: 'green', lessons: 15, progress: 0 },
  { id: 'wiederholung', title: 'Wiederholung', subtitle: '个人复习中心', description: '集中管理个人词汇、错题和收藏，并用多种方式复习。', icon: 'repeat', color: 'slate', lessons: 3, progress: 0 },
]

export const activities: ActivityItem[] = [
  { title: 'Alltagsdeutsch', detail: '第 8 课 · 在咖啡馆点餐', time: '今天 · 09:42', icon: 'chat', color: 'blue' },
  { title: 'Wortschatz训练', detail: '复习了 18 个词汇', time: '昨天 · 18:16', icon: 'book', color: 'violet' },
  { title: 'Technisches Deutsch', detail: '第 3 课 · 描述工作流程', time: '昨天 · 11:05', icon: 'settings', color: 'teal' },
]
