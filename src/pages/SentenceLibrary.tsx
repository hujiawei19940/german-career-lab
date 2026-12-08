import { useEffect, useMemo, useRef, useState } from 'react'
import { sentenceCategories, sentenceLibrary } from '../data/sentenceLibrary'
import type { LearningLevel, LearningSentence } from '../types'
import { Icon } from '../components/Icon'
import { GermanSpeechButton } from '../components/GermanSpeechButton'

const levels: LearningLevel[] = ['A1', 'A2', 'B1', 'B2']
const levelTitles: Record<LearningLevel, string> = { A1: '入门', A2: '基础', B1: '进阶', B2: '熟练' }

export function SentenceLibrary() {
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState<LearningLevel | 'Alle'>('Alle')
  const [category, setCategory] = useState('Alle')
  const [selectedSentence, setSelectedSentence] = useState<LearningSentence | null>(null)
  const searchInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); searchInput.current?.focus() }
      if (event.key === 'Escape') setSelectedSentence(null)
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    return sentenceLibrary.filter((sentence) => {
      const matchesQuery = !normalizedQuery || [sentence.german, sentence.chinese, sentence.category, sentence.grammar, sentence.usageExample, ...sentence.tags]
        .some((value) => value?.toLocaleLowerCase().includes(normalizedQuery))
      return matchesQuery && (level === 'Alle' || sentence.level === level) && (category === 'Alle' || sentence.category === category)
    })
  }, [query, level, category])

  const clearFilters = () => { setQuery(''); setLevel('Alle'); setCategory('Alle') }
  const activeFilters = query.trim() !== '' || level !== 'Alle' || category !== 'Alle'
  return <div className="library-page">
    <div className="library-intro"><div><div className="eyebrow"><span className="eyebrow-line"/> WORTSCHATZ & GRAMMATIK <span className="eyebrow-line"/></div><h1>Satzbibliothek</h1><p>Entdecke deutsche Sätze für Alltag, Lernen und Beruf. 搜索句子、理解语法，在真实语境中学习。</p></div><div className="library-total"><strong>{sentenceLibrary.length}</strong><span>精选例句</span></div></div>

    <section className="library-search-panel panel" aria-label="句子搜索和筛选"><label className="library-search"><Icon name="search" size={19}/><input ref={searchInput} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索德语句子、中文翻译、关键词或标签…" aria-label="搜索句子"/>{query && <button className="search-clear" onClick={() => setQuery('')} aria-label="清除搜索"><Icon name="close" size={15}/></button>}<kbd>⌘ K</kbd></label><div className="filter-row"><div className="filter-group"><span className="filter-label">德语等级</span><div className="filter-pills">{(['Alle', ...levels] as const).map(item=><button key={item} className={`filter-pill ${level === item ? 'filter-selected' : ''}`} onClick={() => setLevel(item)}>{item === 'Alle' ? '全部' : item}</button>)}</div></div><div className="category-filter"><label className="filter-label" htmlFor="category-select">学习类别</label><select id="category-select" value={category} onChange={(event) => setCategory(event.target.value)}><option value="Alle">全部类别</option>{sentenceCategories.map(item=><option key={item} value={item}>{item}</option>)}</select><Icon name="chevron" size={14}/></div></div></section>

    <div className="library-results-head"><div><strong>{results.length}</strong><span> 条句子</span><span className="result-divider">·</span><span>共 {sentenceLibrary.length} 条</span></div>{activeFilters && <button className="reset-filters" onClick={clearFilters}>清除所有筛选 <Icon name="close" size={13}/></button>}</div>
    {activeFilters && <div className="active-filter-list" aria-label="当前筛选条件">{query.trim() && <button className="active-filter" onClick={() => setQuery('')}>搜索：{query}<Icon name="close" size={12}/></button>}{level !== 'Alle' && <button className="active-filter" onClick={() => setLevel('Alle')}>等级：{level}<Icon name="close" size={12}/></button>}{category !== 'Alle' && <button className="active-filter" onClick={() => setCategory('Alle')}>类别：{category}<Icon name="close" size={12}/></button>}</div>}
    {results.length ? <div className="sentence-grid">{results.map(sentence=><article className="sentence-card panel" key={sentence.id}><div className="sentence-card-top"><span className={`level-badge level-${sentence.level.toLowerCase()}`}>{sentence.level} · {levelTitles[sentence.level]}</span><span className="sentence-category">{sentence.category}</span></div><div className="sentence-german-row"><p className="sentence-german">{sentence.german}</p><GermanSpeechButton sentenceId={sentence.id} text={sentence.german}/></div><p className="sentence-chinese">{sentence.chinese}</p><div className="sentence-tags">{sentence.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="sentence-card-bottom"><span><Icon name="spark" size={14}/> 语法提示</span><button onClick={() => setSelectedSentence(sentence)}>查看详情 <Icon name="arrow" size={14}/></button></div></article>)}</div> : <div className="empty-results panel"><span className="empty-icon"><Icon name="search" size={22}/></span><h2>没有找到匹配的句子</h2><p>试试其他德语或中文关键词，或者调整等级和类别筛选。</p><button className="hero-cta" onClick={clearFilters}>清除筛选 <Icon name="arrow" size={15}/></button></div>}

    {selectedSentence && <div className="detail-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedSentence(null) }}><section className="sentence-detail panel" role="dialog" aria-modal="true" aria-labelledby="detail-title"><div className="detail-header"><span className="section-kicker">SATZ IM KONTEXT</span><button className="detail-close" onClick={() => setSelectedSentence(null)} aria-label="关闭句子详情"><Icon name="close" size={19}/></button></div><div className="detail-meta"><span className={`level-badge level-${selectedSentence.level.toLowerCase()}`}>{selectedSentence.level} · {levelTitles[selectedSentence.level]}</span><span>{selectedSentence.category}</span></div><h2 id="detail-title" className="detail-german">{selectedSentence.german}</h2><p className="detail-chinese">{selectedSentence.chinese}</p><div className="detail-audio-row"><GermanSpeechButton sentenceId={selectedSentence.id} text={selectedSentence.german} size="large"/></div><div className="detail-section"><h3><span className="detail-section-icon"><Icon name="book" size={15}/></span>语法说明</h3><p>{selectedSentence.grammar}</p></div>{selectedSentence.usageExample && <div className="detail-section usage-section"><h3><span className="detail-section-icon"><Icon name="chat" size={15}/></span>使用示例</h3><p className="usage-german">{selectedSentence.usageExample}</p>{selectedSentence.usageTranslation && <p className="usage-chinese">{selectedSentence.usageTranslation}</p>}</div>}<div className="detail-section"><h3><span className="detail-section-icon"><Icon name="target" size={15}/></span>难度与标签</h3><div className="detail-tags">{selectedSentence.tags.map(tag=><span key={tag}>{tag}</span>)}</div></div><div className="detail-footer"><span>句子编号 · {selectedSentence.id}</span><button onClick={() => setSelectedSentence(null)}>完成 <Icon name="check" size={15}/></button></div></section></div>}
  </div>
}
