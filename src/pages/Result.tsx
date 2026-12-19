import { useMemo, useState, useRef } from 'react'
import { Navigate } from 'react-router-dom'
import { ChevronRight, Download, RotateCcw, X } from 'lucide-react'
import { useQuiz } from '../store'
import { calculateResult } from '../utils/calculateResult'
import { makeCard } from '../utils/shareCard'
import { axes, questions } from '../data/questions'
import type { Profile } from '../data/composers'
import { media } from '../data/media'
import { Notes } from '../components/Details'
import { Spark } from '../components/Artwork'

export function Result({ open }: { open: (c: Profile) => void }) {
  const { answers, reset } = useQuiz()
  const result = useMemo(() => answers.length === questions.length ? calculateResult(answers) : null, [answers])
  const [url, setUrl] = useState('')
  const [failed, setFailed] = useState(false)
  const card = useRef<HTMLDialogElement>(null)
  if (!result) return <Navigate to="/test" replace/>
  const { first, second, traits } = result
  const c = first.composer
  async function share() {
    try {
      const data = url || await makeCard(c, traits, first.match)
      setUrl(data)
      card.current?.showModal()
    } catch { setFailed(true) }
  }

  return <main className="result">
    <section className="identity">
      <div className="portrait"><img src={media[c.id].portrait} alt={c.name+'肖像'}/><Spark/></div>
      <div>
        <p className="match-info">跟你最合拍的是 <span>·</span> 匹配度 {first.match}%</p>
        <h1>{c.name}</h1>
        <div className="signature">{c.english}</div>
        <div className="nickname">{c.nickname}</div>
        <p>{c.description}</p>
      </div>
    </section>
    <div className="analysis grid md:grid-cols-2">
      <Notes composer={c}/>
      <section className="traits">
        <div className="flex justify-between items-center"><h3 className="section-title">你俩像在哪儿？</h3>
          <div className="legend"><span>你</span><span>{c.name}</span></div>
        </div>
        {axes.map(([a,b,left,right])=><div key={a} className="axis">
          <div className="flex justify-between">
            <span>{left} {traits[a]}</span><span>{traits[b]} {right}</span>
          </div>
          <div className="scale" aria-label={c.name+'的'+left+c.traits[a]+'，'+right+c.traits[b]}>
            <i style={{left:c.traits[b]+'%'}} title={left+' '+c.traits[a]+' · '+right+' '+c.traits[b]}/>
            <b style={{left:traits[b]+'%'}}/>
          </div>
        </div>)}
        <button className="second" onClick={()=>open(second.composer)}>
          <img src={media[second.composer.id].portrait} alt=""/>
          <span>差一点就是{second.composer.name}<small>匹配度 {second.match}%（点开听听）</small></span>
          <ChevronRight size={19}/>
        </button>
      </section>
    </div>
    <div className="result-actions flex justify-center gap-4">
      <button className="primary" onClick={share}><Download size={18}/>保存结果卡</button>
      <button className="secondary" onClick={reset}><RotateCcw size={17}/>再测一次</button>
    </div>
    {failed && <p role="alert">结果卡没存上（先截个屏也行）</p>}
    <dialog ref={card} className="card" aria-label="结果卡预览" onClick={e=>{if(e.target===card.current) card.current.close()}}>
      <button className="close" aria-label="关闭结果卡" onClick={()=>card.current?.close()}><X/></button>
      {url && <img src={url} alt="长按保存结果卡"/>}
      <a className="primary" href={url} download={'CMTI-'+c.name+'.png'}><Download size={17}/>下载图片</a>
      <p>手机上也可以长按图片保存</p>
    </dialog>
  </main>
}
