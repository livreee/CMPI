import { useRef, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { composers, type Profile } from '../data/composers'
import { media } from '../data/media'
import { usePlayer } from './Audio'
import { Notes } from './Details'

export type Panel = 'about' | 'library' | Profile

export function Library({ show, onClose }: { show: Panel, onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [profile, setProfile] = useState<Profile | null>(typeof show==='string' ? null : show)
  const player = usePlayer()
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => { dialog.current!.scrollTop = 0 },[profile])
  function close() {
    player.stop()
    onClose()
  }

  return <dialog ref={dialog} className="panel" aria-label={show==='about'?'测试说明':'作曲家图鉴'}
    onCancel={close} onClick={e => { if (e.target===dialog.current) close() }}>
    <div className="panel-inner">
      <div className="panel-head flex items-center justify-between">
        {profile ? <button onClick={()=>{player.stop(); setProfile(null)}}><ChevronLeft size={18}/>作曲家图鉴</button> : <h2>{show==='about'?'测试说明':'作曲家图鉴'}</h2>}
        <button className="close" onClick={close} aria-label="关闭"><X size={22}/></button>
      </div>
      {show==='about' ? <article className="about">
        <h3>我连五线谱都看不懂，能测吗？</h3>
        <p>能啊。第一题要是看懂了，可能反而选不出来（你看一眼就知道了）。一共 12 题，每题选一个最像你的。进度存在这个浏览器里，中途溜去练琴也能回来接着选。</p>
        <h3>你凭什么说我像贝多芬？</h3>
        <p>凭你自己选的呀（摊手）。内省还是外放，严谨还是随性，偏爱传承还是先锋，更吃旋律还是节奏……把这四组分数拿去和 12 位作曲家比一比，距离最近的两位就来跟你见面了。（用的是欧几里得距离，放心，不考）</p>
        <h3>那我能写进音乐史作业里吗？</h3>
        <p>曲子和谱子可以去 IMSLP 国际乐谱库查，链接给你放好了。人格和分数纯属娱乐，不能拿来做心理诊断（也别写“据研究，勃拉姆斯约人听音乐会只敢说票多了一张”）。</p>
        <p>试听来自 Apple Music，点播放才会联网加载（每段约 30 秒）。肖像来自 IMSLP，没赶上照相机发明的几位用的是画像。第一题的照片由出题人提供。</p>
      </article> : profile ? <article className="bio">
        <div className="flex items-center gap-5">
          <img src={media[profile.id].portrait} alt={profile.name}/>
          <div><h2>{profile.name}</h2><p>{profile.english}<br/>{profile.years}</p></div>
        </div>
        <h3 className="section-title">{profile.nickname}</h3>
        <p>{profile.description}</p>
        <Notes composer={profile}/>
      </article> : <div className="catalog grid grid-cols-2">
        {composers.map(c=><button key={c.id} onClick={()=>setProfile(c)}>
          <img src={media[c.id].portrait} alt=""/>
          <span>{c.name}<small>{c.years}</small></span><ChevronRight size={16}/>
        </button>)}
      </div>}
    </div>
  </dialog>
}
