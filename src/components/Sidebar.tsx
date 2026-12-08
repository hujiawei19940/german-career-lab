import { modules } from '../data/modules'
import { Icon } from './Icon'

interface SidebarProps {
  activePage: string
  onNavigate: (page: string) => void
  open: boolean
  onClose: () => void
}

export function Sidebar({ activePage, onNavigate, open, onClose }: SidebarProps) {
  const navigate = (page: string) => { onNavigate(page); onClose() }
  return <>
    {open && <button className="sidebar-scrim" aria-label="关闭菜单" onClick={onClose} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <button className="brand" onClick={() => navigate('dashboard')} aria-label="Deutschwerk 首页">
        <span className="brand-mark"><span>D</span></span><span className="brand-name">sprach<span>raum</span><small>GERMAN CAREER LAB</small></span>
      </button>
      <div className="sidebar-label">主菜单 <span>MENU</span></div>
      <nav className="primary-nav" aria-label="主导航">
        <button className={`nav-link ${activePage === 'dashboard' ? 'active' : ''}`} onClick={() => navigate('dashboard')}><Icon name="grid" /><span>学习总览</span>{activePage === 'dashboard' && <i />}</button>
        <button className={`nav-link ${activePage === 'satzbibliothek' ? 'active' : ''}`} onClick={() => navigate('satzbibliothek')}><Icon name="book" /><span>Satzbibliothek</span>{activePage === 'satzbibliothek' && <i />}</button>
        <button className={`nav-link ${activePage === 'grammatik' ? 'active' : ''}`} onClick={() => navigate('grammatik')}><Icon name="book" /><span>Grammatik</span>{activePage === 'grammatik' && <i />}</button>
      </nav>
      <div className="sidebar-label module-label">学习模块 <span>MODULES</span></div>
      <nav className="module-nav" aria-label="学习模块">
        {modules.map((module) => <button key={module.id} className={`nav-link ${activePage === module.id ? 'active' : ''}`} onClick={() => navigate(module.id)}><Icon name={module.icon as 'chat'} /><span>{module.title}</span>{activePage === module.id && <i />}</button>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="weekly-card"><div className="weekly-icon"><Icon name="fire" size={17} /></div><div><strong>学习势头不错！</strong><p>再学 2 天，达成每周目标</p></div><div className="week-dots"><span className="done"/><span className="done"/><span className="done"/><span className="today"/><span/><span/><span/></div></div>
        <div className="profile-row"><div className="avatar">林</div><div className="profile-copy"><strong>林同学</strong><span>B1 学习者</span></div><button className="icon-button profile-more" aria-label="个人菜单">···</button></div>
      </div>
    </aside>
  </>
}
