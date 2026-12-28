import { useEffect, useState } from 'react'
import { ITEMS, NAV } from './data/nav'
import { getLesson } from './data/course'
import { href, usePath } from './lib/router'
import { patch, useStore } from './lib/store'
import { Icon, Logo } from './components/Icon'
import { AskHost, askClaude } from './components/Ask'
import { UiHost } from './components/ui'
import { Search, Splash, StartGuide } from './components/Shell'
import { Home } from './pages/Home'
import { AcademyPage, LessonPage } from './pages/Academy'
import { ProgramPage } from './pages/Program'
import { ExamsPage } from './pages/Exams'
import { DiaryPage, NotesPage, SoundsPage, TalkPage, TalksPage, TodayPage, VerbsPage } from './pages/Practice'
import { AIPage, ConfidencePage, NotFound, ProgressPage, SectionsPage, SettingsPage, VocabPage } from './pages/More'

function Page({ path }: { path: string }) {
  const [, a, b] = path.split('/')
  switch (a) {
    case '': return <Home />
    case 'mi-programa': return <ProgramPage />
    case 'academia': return b ? <LessonPage key={b} id={b} /> : <AcademyPage />
    case 'confianza': return <ConfidencePage />
    case 'examenes': return <ExamsPage tab={b} />
    case 'vocabulario': return <VocabPage q={b} />
    case 'ingles-de-hoy': return <TodayPage />
    case 'conversaciones': return b ? <TalkPage id={b} /> : <TalksPage />
    case 'pronunciacion': return <SoundsPage />
    case 'verbos': return <VerbsPage />
    case 'diario': return <DiaryPage />
    case 'cuaderno': return <NotesPage />
    case 'progreso': return <ProgressPage />
    case 'ia': return <AIPage />
    case 'secciones': return <SectionsPage />
    case 'ajustes': return <SettingsPage />
    default: return <NotFound />
  }
}

export default function App() {
  const path = usePath()
  const theme = useStore(s => s.theme)
  const name = useStore(s => s.name)
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const root = '/' + path.split('/')[1]
  const item = ITEMS.find(i => i.path === root)
  const lesson = root === '/academia' ? getLesson(path.split('/')[2] ?? '') : undefined
  const label = lesson?.title ?? item?.label ?? ''
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => { setMenu(false); window.scrollTo(0, 0); document.title = (label && root !== '/' ? label + ' · ' : '') + 'English Academy by Nuhr' }, [path, label, root])
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      const typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' || (e.key === '/' && !typing)) { e.preventDefault(); setSearch(true) }
      if (e.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])
  return <div className="app">
    <a className="sr-only" href="#contenido" onClick={e => { e.preventDefault(); document.getElementById('contenido')?.focus() }}>Saltar al contenido</a>
    <div className={'scrim' + (menu ? ' open' : '')} onClick={() => setMenu(false)} />
    <nav className={'sidebar' + (menu ? ' open' : '')} aria-label="Menú principal">
      <a className="brand" href={href('/')} style={{ color: 'inherit', textDecoration: 'none' }}><Logo /><div><div className="brand-name">English Academy</div><div className="brand-sub">by Nuhr</div></div></a>
      {NAV.map(g => <div className="nav-group" key={g.label}><div className="nav-group-btn" style={{ cursor: 'default' }}>{g.label}</div>{g.items.map(i => <a key={i.path} href={href(i.path)} className={'nav-link' + (i.path === root ? ' active' : '')} aria-current={i.path === root ? 'page' : undefined}><Icon name={i.icon} />{i.label}</a>)}</div>)}
    </nav>
    <div className="main">
      <header className="topbar">
        <button className="btn ghost icon-btn hamburger" aria-label="Abrir menú" onClick={() => setMenu(true)}><Icon name="menu" /></button>
        <div className="crumbs"><b>{label}</b></div>
        <button className="btn sm" onClick={() => setSearch(true)} aria-label="Buscar"><Icon name="search" /><span className="hide-sm">Buscar</span><span className="kbd hide-sm">Ctrl K</span></button>
        <button className="btn sm" aria-label="Preguntar a la IA" onClick={() => askClaude(lesson ? `Estoy estudiando inglés (${lesson.level}), la lección «${lesson.title}». Mi duda es: ` : 'Estoy estudiando inglés, entre A2 y B2, y hablo español. Mi duda es: ')}><Icon name="help" /><span className="hide-sm">Tengo una duda</span></button>
        <button className="btn ghost icon-btn" aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo noche'} onClick={() => patch({ theme: theme === 'dark' ? 'light' : 'dark' })}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
        {name && <a className="btn ghost sm hide-sm" href={href('/ajustes')}><Icon name="user" />{name}</a>}
      </header>
      <main className="content" id="contenido" tabIndex={-1} style={{ outline: 'none' }}><Page path={path} /></main>
      <footer className="footer">English Academy by Nuhr. Tu progreso se guarda solo en este navegador. <a href={href('/ajustes')}>Hacer una copia</a></footer>
    </div>
    {search && <Search onClose={() => setSearch(false)} />}
    <UiHost /><AskHost /><StartGuide /><Splash />
  </div>
}
