import { activities, modules } from '../data/modules'
import { dailySentence } from '../data/learningSentences'
import { learningSentences } from '../data/learningSentences'
import { Icon } from '../components/Icon'
import { ModuleCard } from '../components/ModuleCard'
import { GermanSpeechButton } from '../components/GermanSpeechButton'

interface DashboardProps { onNavigate: (id: string) => void }

const levelInfo = [
  { level: 'A1', title: '入门', detail: '打好基础', progress: 100 },
  { level: 'A2', title: '基础', detail: '日常交流', progress: 78 },
  { level: 'B1', title: '进阶', detail: '独立表达', progress: 36 },
  { level: 'B2', title: '熟练', detail: '自如沟通', progress: 0 },
]

export function Dashboard({ onNavigate }: DashboardProps) {
  const sentenceIndex = learningSentences.findIndex((sentence) => sentence.id === dailySentence.id)
  return <div className="dashboard-page">
    <section className="welcome-row">
      <div><div className="eyebrow"><span className="eyebrow-line" /> DEIN LERNRAUM <span className="eyebrow-line" /></div><h1>Guten Morgen, 林同学 <span className="wave">✳</span></h1><p className="welcome-subtitle">每一步练习，都让你的德语与职业未来更进一步。</p></div>
      <div className="date-chip"><Icon name="calendar" size={16} /><span>星期日，12月 6日</span></div>
    </section>

    <section className="hero-panel">
      <div className="hero-copy"><span className="hero-kicker"><Icon name="spark" size={14} /> DEIN WEG. DEIN TEMPO.</span><h2>Deutsch lernen.<br/><em>Karriere aufbauen.</em></h2><p>从生活德语到职场表达，找到适合你的学习节奏。</p><button className="hero-cta" onClick={() => onNavigate('alltagsdeutsch')}>继续上次学习 <Icon name="arrow" size={16} /></button></div>
      <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-sun"/><div className="art-book"><div className="book-left"><span>Guten<br/>Morgen</span><i/><i/><i/></div><div className="book-right"><span>你好<br/>世界</span><i/><i/><i/></div></div><div className="art-note note-one">Lernen ✦</div><div className="art-note note-two">A1 → B2</div><div className="art-sparkle">✳</div></div>
      <div className="hero-index"><span>01</span><i/> YOUR LEARNING JOURNEY</div>
    </section>

    <section className="stats-row" aria-label="学习统计">
      <article className="stat-card"><span className="stat-icon blue"><Icon name="target" size={18}/></span><div><span className="stat-label">总学习进度</span><strong>38<span>%</span></strong></div><div className="stat-note"><span className="mini-trend">↗</span> 本周 +6%</div><div className="stat-line"><i style={{width:'38%'}}/></div></article>
      <article className="stat-card"><span className="stat-icon orange"><Icon name="fire" size={18}/></span><div><span className="stat-label">连续学习</span><strong>4<span> 天</span></strong></div><div className="stat-note">保持你的节奏</div><div className="streak-dots"><i/><i/><i/><i className="current"/><i/><i/><i/></div></article>
      <article className="stat-card"><span className="stat-icon violet"><Icon name="clock" size={18}/></span><div><span className="stat-label">本周学习时间</span><strong>2.5<span> 小时</span></strong></div><div className="stat-note"><span className="mini-trend">↗</span> 目标 4 小时</div><div className="stat-line"><i style={{width:'62%'}}/></div></article>
    </section>

    <section className="section-heading"><div><span className="section-kicker">DEIN LERNPFAD</span><h2>选择你的学习模块</h2><p>七个主题，陪你从生活德语走向职业自信。</p></div><button className="text-action" onClick={() => onNavigate('alltagsdeutsch')}>查看学习路径 <Icon name="arrow" size={15}/></button></section>
    <section className="module-grid" aria-label="七个学习模块">{modules.map((module) => <ModuleCard key={module.id} module={module} onClick={onNavigate}/>)}</section>

    <section className="lower-grid">
      <article className="level-panel panel"><div className="panel-heading"><div><span className="section-kicker">EUROPÄISCHER REFERENZRAHMEN</span><h2>你的德语等级</h2></div><button className="subtle-link">了解 CEFR <Icon name="arrow" size={14}/></button></div><p className="panel-description">从基础交流到熟练表达，稳步迈向下一个等级。</p><div className="level-lane">{levelInfo.map((item, index) => <div className={`level-item ${item.progress > 0 ? 'level-started' : ''}`} key={item.level}><div className="level-top"><span className={`level-badge level-${item.level.toLowerCase()}`}>{item.level}</span>{index < 3 && <span className={`level-connector ${item.progress === 100 ? 'connector-done' : ''}`} />}</div><strong>{item.title}</strong><span>{item.detail}</span><div className="level-progress"><i style={{width:`${item.progress}%`}}/></div><small>{item.progress === 100 ? '已完成' : item.progress > 0 ? `学习中 · ${item.progress}%` : '即将解锁'}</small></div>)}</div><div className="level-footer"><span><i className="legend-dot done-dot"/> 已掌握</span><span><i className="legend-dot inprogress-dot"/> 正在学习</span><span><i className="legend-dot next-dot"/> 下一阶段</span></div></article>

      <article className="daily-panel panel"><div className="daily-head"><div className="daily-label"><span className="daily-spark">✳</span><div><span className="section-kicker">SATZ DES TAGES</span><h2>每日一句</h2></div></div><span className="level-badge level-b1">B1</span></div><div className="daily-quote-mark">“</div><blockquote>{dailySentence.german}</blockquote><div className="daily-translation">{dailySentence.chinese}</div><div className="daily-rule"/><div className="daily-tags"><span>{dailySentence.category}</span>{dailySentence.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="daily-foot"><span>今日句子 · {sentenceIndex + 1} / {learningSentences.length}</span><GermanSpeechButton sentenceId={dailySentence.id} text={dailySentence.german}/><button aria-label="学习更多例句" onClick={() => onNavigate('wiederholung')}><Icon name="arrow" size={16}/></button></div></article>
    </section>

    <section className="activity-panel panel"><div className="panel-heading"><div><span className="section-kicker">DEIN FORTSCHRITT</span><h2>最近学习</h2></div><button className="subtle-link" onClick={() => onNavigate('wiederholung')}>全部记录 <Icon name="arrow" size={14}/></button></div><div className="activity-list">{activities.map((activity, index) => <div className="activity-item" key={`${activity.title}-${index}`}><span className={`activity-icon ${activity.color}`}><Icon name={activity.icon as 'chat'} size={17}/></span><div className="activity-copy"><strong>{activity.title}</strong><span>{activity.detail}</span></div><span className="activity-time">{activity.time}</span><span className="activity-complete"><Icon name="check" size={14}/></span></div>)}</div></section>
    <footer className="page-footer"><span>继续保持，你做得很好。 <span className="footer-german">Weiter so!</span></span><span>DEUTSCH LERNEN · ZUKUNFT GESTALTEN</span></footer>
  </div>
}
