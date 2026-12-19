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
        <h3>不会弹琴，也能测吗？</h3>
        <p>能。12 道题，每题挑一个最像你的反应。看不懂谱也没关系，第一题甚至允许你尝一口。答案自动保存在这台设备的浏览器里，随时可以回来接着选。</p>
        <h3>作曲家怎么配对？</h3>
        <p>根据你的选择，分别计算内省与外放、严谨与随性、传承与先锋、旋律与节奏四组倾向，再用欧几里得距离找出跟你最接近的两位作曲家。距离越小，匹配度越高。</p>
        <h3>可以拿去交音乐史作业吗？</h3>
        <p>作品资料附了 IMSLP 国际乐谱库的出处，欢迎翻谱。人格设定和分数是为娱乐写的，既不能诊断你，也不能替作曲家本人发言。</p>
        <p>试听由 Apple Music 在线提供，点击播放才会联网加载。肖像取自 IMSLP，摄影术出现前的作曲家使用画作。第一题图片由出题人提供。</p>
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
