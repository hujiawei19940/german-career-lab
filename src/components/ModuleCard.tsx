import type { LearningModule } from '../types'
import { Icon } from './Icon'

interface ModuleCardProps { module: LearningModule; onClick: (id: string) => void }
export function ModuleCard({ module, onClick }: ModuleCardProps) {
  return <button className="module-card" onClick={() => onClick(module.id)}>
    <div className="module-card-top"><span className={`module-icon ${module.color}`}><Icon name={module.icon as 'chat'} size={21} /></span><span className="card-arrow"><Icon name="arrow" size={16} /></span></div>
    <div className="module-title">{module.title}</div><div className="module-subtitle">{module.subtitle}</div><p>{module.description}</p>
    <div className="module-meta"><span><Icon name="play" size={13} /> {module.lessons} 节课程</span><strong>{module.progress}%</strong></div>
    <div className="progress-track"><span style={{ width: `${module.progress}%` }} /></div>
  </button>
}
