import { lazy, Suspense, useEffect, useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { Topbar } from './components/Topbar'
import { Dashboard } from './pages/Dashboard'
import { ModulePage } from './pages/ModulePage'
import { SentenceLibrary } from './pages/SentenceLibrary'
import { SelbstlernenCoursePage } from './pages/SelbstlernenCoursePage'
const EverydayTraining = lazy(() => import('./pages/EverydayTraining').then(module => ({ default: module.EverydayTraining })))
const GrammarCenter = lazy(() => import('./pages/GrammarCenter').then(module => ({ default: module.GrammarCenter })))
import { modules } from './data/modules'
import './App.css'

function pageFromHash() { return window.location.hash.replace(/^#\/?/, '') || 'dashboard' }
function App() {
  const [activePage, setActivePage] = useState(pageFromHash)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  useEffect(() => { const sync = () => setActivePage(pageFromHash()); window.addEventListener('hashchange', sync); return () => window.removeEventListener('hashchange', sync) }, [])
  const navigate = (page: string) => { if (page === activePage) return; window.location.hash = page === 'dashboard' ? 'dashboard' : page; setActivePage(page) }
  const currentModule = modules.find(module => module.id === activePage)
  const activeTitle = activePage === 'satzbibliothek' ? 'Satzbibliothek' : activePage === 'grammatik' ? 'Grammatik' : currentModule?.title ?? '学习总览'
  return <div className="app-shell"><Sidebar activePage={activePage} onNavigate={navigate} open={mobileNavOpen} onClose={() => setMobileNavOpen(false)}/><main className="main-shell"><Topbar onMenu={() => setMobileNavOpen(true)} activeTitle={activeTitle}/><div className="main-content">{activePage === 'satzbibliothek' ? <SentenceLibrary/> : activePage === 'alltagsdeutsch' ? <Suspense fallback={<div className="panel grammar-loading">Alltagstraining lädt…</div>}><EverydayTraining/></Suspense> : activePage === 'grammatik' ? <Suspense fallback={<div className="panel grammar-loading">语法中心加载中…</div>}><GrammarCenter/></Suspense> : activePage === 'selbstlernen' ? <SelbstlernenCoursePage/> : currentModule ? <ModulePage module={currentModule} onBack={() => navigate('dashboard')}/> : <Dashboard onNavigate={navigate}/>}</div></main></div>
}
export default App
