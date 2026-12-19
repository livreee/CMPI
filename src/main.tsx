import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { BookOpen, CircleHelp, VolumeX, Volume2, LoaderCircle, ArrowUpRight } from 'lucide-react'
import { Landing } from './pages/Landing'
import { Test } from './pages/Test'
import { Result } from './pages/Result'
import { Library, type Panel } from './components/Library'
import { Lyre, Staff, Spark } from './components/Artwork'
import { PlayerProvider, usePlayer } from './components/Audio'
import { useQuiz } from './store'
import { calculateResult } from './utils/calculateResult'
import { questions } from './data/questions'
import { media } from './data/media'
import './style.css'

const siteTitle = document.title

function Footer({ result }: { result:boolean }) {
  const player = usePlayer()
  const answers = useQuiz(state=>state.answers)
  const composer = result && answers.length===questions.length ? calculateResult(answers).first.composer : null
  const id = composer?.id ?? 'beethoven'
  const current = id===player.id ? player.status : 'paused'
  const active = current === 'playing' || current === 'loading'
  const [hint, setHint] = useState(false)
  useEffect(()=>{
    if(!hint) return
    const timer = setTimeout(()=>setHint(false),5500)
    return ()=>clearTimeout(timer)
  },[hint])
  return <footer className="site-footer flex items-center">
    <span className="tempo">♩ = 72 <i>Andante</i></span>
    <div className="flourish" aria-hidden="true"><i/><Spark/><i/></div>
    <div className="sound">
      {(current==='failed'||hint||active) && <div className="sound-hint" role="status">
        {current==='failed' ? '暂时无法试听，请重试或打开原曲' : composer ? '边听边看吧 · '+composer.work : '贝多芬 · 第五交响曲，第一乐章'}
        <a href={media[id].trackUrl} target="_blank" rel="noreferrer">Apple Music <ArrowUpRight size={13}/></a>
      </div>}
      <button aria-label={active ? '暂停音乐':'试听音乐'} aria-pressed={active} title={active ? '暂停音乐' : '试听音乐'}
        onClick={()=>{setHint(!active);player.toggle(id)}}>
        {current==='loading'? <LoaderCircle className="animate-spin" size={19}/> : active?<Volume2 size={19}/>:<VolumeX size={19}/>}
      </button>
    </div>
  </footer>
}

function App() {
  const { pathname } = useLocation()
  const [panel,setPanel] = useState<Panel | null>(null)
  const player = usePlayer()
  useEffect(()=>{
    window.scrollTo(0,0)
    setPanel(null)
    player.stop()
    document.title = (pathname==='/test'?'正在答题 · ':pathname==='/result'?'我的结果 · ':'')+siteTitle
  }, [pathname])
  function show(panel: Panel) {
    player.stop()
    setPanel(panel)
  }
  return <div className={'app '+(pathname==='/' ? 'home' : 'inner')}>
    <Staff/>
    <header className="site-head flex justify-between items-center">
      <Link to="/" className="brand" aria-label="CMTI 首页"><Lyre/>CMTI</Link>
      <nav className="flex items-center">
        <button onClick={()=>show('library')}><BookOpen/>作曲家图鉴</button>
        <button onClick={()=>show('about')}><CircleHelp/>测试说明</button>
      </nav>
    </header>
    <Routes>
      <Route path="/test" element={<Test/>}/>
      <Route path="/result" element={<Result open={show}/>}/>
      <Route path="*" element={<Landing/>}/>
    </Routes>
    <Footer key={pathname} result={pathname==='/result'}/>
    {panel && <Library show={panel} onClose={()=>setPanel(null)}/>}
  </div>
}

createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user"><HashRouter><PlayerProvider><App/></PlayerProvider></HashRouter></MotionConfig>
)
