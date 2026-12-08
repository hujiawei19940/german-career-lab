import { lazy, Suspense, useEffect, useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { Topbar } from './components/Topbar'
import { Dashboard } from './pages/Dashboard'
import { ModulePage } from './pages/ModulePage'
import { SentenceLibrary } from './pages/SentenceLibrary'
import { SelbstlernenCoursePage } from './pages/SelbstlernenCoursePage'
import { PwaStatus } from './components/PwaStatus'
const EverydayTraining = lazy(() => import('./pages/EverydayTraining').then(module => ({ default: module.EverydayTraining })))
const GrammarCenter = lazy(() => import('./pages/GrammarCenter').then(module => ({ default: module.GrammarCenter })))
const CareerJobTraining = lazy(() => import('./pages/CareerJobTraining').then(module => ({ default: module.CareerJobTraining })))
const InterviewTraining = lazy(() => import('./pages/InterviewTraining').then(module => ({ default: module.InterviewTraining })))
const TechnicalTraining = lazy(() => import('./pages/TechnicalTraining').then(module => ({ default: module.TechnicalTraining })))
const SustainabilityTraining = lazy(() => import('./pages/SustainabilityTraining').then(module => ({ default: module.SustainabilityTraining })))
const ReviewCenter = lazy(() => import('./pages/ReviewCenter').then(module => ({ default: module.ReviewCenter })))
import { modules } from './data/modules'
import './App.css'

function pageFromHash() { return window.location.hash.replace(/^#\/?/, '').split('?')[0] || 'dashboard' }
function App() {
  const [activePage, setActivePage] = useState(pageFromHash)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  useEffect(() => { const sync = () => setActivePage(pageFromHash()); window.addEventListener('hashchange', sync); return () => window.removeEventListener('hashchange', sync) }, [])
  const navigate = (page: string) => { if (page === activePage) return; window.location.hash = page === 'dashboard' ? 'dashboard' : page; setActivePage(page) }
  const currentModule = modules.find(module => module.id === activePage)
  const activeTitle = activePage === 'satzbibliothek' ? 'Satzbibliothek' : activePage === 'grammatik' ? 'Grammatik' : currentModule?.title ?? '学习总览'
  return <div className="app-shell"><Sidebar activePage={activePage} onNavigate={navigate} open={mobileNavOpen} onClose={() => setMobileNavOpen(false)}/><main className="main-shell"><Topbar onMenu={() => setMobileNavOpen(true)} activeTitle={activeTitle}/><div className="main-content">{activePage === 'satzbibliothek' ? <SentenceLibrary/> : activePage === 'alltagsdeutsch' ? <Suspense fallback={<div className="panel grammar-loading">Alltagstraining lädt…</div>}><EverydayTraining/></Suspense> : activePage === 'grammatik' ? <Suspense fallback={<div className="panel grammar-loading">语法中心加载中…</div>}><GrammarCenter/></Suspense> : activePage === 'selbstlernen' ? <SelbstlernenCoursePage/> : activePage === 'karriere-job' ? <Suspense fallback={<div className="panel grammar-loading">Bewerbungstraining lädt…</div>}><CareerJobTraining/></Suspense> : activePage === 'vorstellungsgespraech' ? <Suspense fallback={<div className="panel grammar-loading">Interviewtraining lädt…</div>}><InterviewTraining/></Suspense> : activePage === 'technisches-deutsch' ? <Suspense fallback={<div className="panel grammar-loading">Technisches Deutsch lädt…</div>}><TechnicalTraining/></Suspense> : activePage === 'nachhaltigkeit' ? <Suspense fallback={<div className="panel grammar-loading">Nachhaltigkeit lädt…</div>}><SustainabilityTraining/></Suspense> : activePage === 'wiederholung' ? <Suspense fallback={<div className="panel grammar-loading">Wiederholung lädt…</div>}><ReviewCenter/></Suspense> : currentModule ? <ModulePage module={currentModule} onBack={() => navigate('dashboard')}/> : <Dashboard onNavigate={navigate}/>}</div></main><PwaStatus/></div>
}
export default App
