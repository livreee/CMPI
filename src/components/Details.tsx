import { ArrowUpRight } from 'lucide-react'
import { media } from '../data/media'
import type { Profile } from '../data/composers'
import { Player } from './Audio'

export function Notes({ composer }: { composer: Profile }) {
  const data = media[composer.id]
  return <div className="notes">
    <Player composer={composer}/>
    <h3 className="section-title">听我多嘴两句</h3>
    <p>{composer.note}</p>
    <div className="sources flex flex-wrap gap-x-5 gap-y-2">
      <a href={data.workSource} target="_blank" rel="noreferrer">IMSLP 作品资料与乐谱 <ArrowUpRight size={14}/></a>
      <a href={data.portraitSource} target="_blank" rel="noreferrer">肖像出处 <ArrowUpRight size={14}/></a>
    </div>
  </div>
}
