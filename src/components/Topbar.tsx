import { Icon } from './Icon'

interface TopbarProps { onMenu: () => void; activeTitle: string }
export function Topbar({ onMenu, activeTitle }: TopbarProps) {
  return <header className="topbar">
    <button className="icon-button mobile-menu" onClick={onMenu} aria-label="打开导航"><Icon name="menu" /></button>
    <div className="breadcrumb"><span>Deutsch lernen</span><Icon name="chevron" size={14} /><strong>{activeTitle}</strong></div>
    <div className="topbar-actions"><div className="search-box"><Icon name="search" size={17} /><span>搜索课程、词汇...</span><kbd>⌘ K</kbd></div><button className="icon-button notification" aria-label="通知"><Icon name="bell" size={19} /><i /></button><div className="top-avatar">林</div></div>
  </header>
}
