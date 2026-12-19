import { useEffect, useRef, useState, type ReactNode, createContext, useContext } from 'react'
import { ArrowUpRight, LoaderCircle, Pause, Play } from 'lucide-react'
import { media } from '../data/media'
import type { Profile } from '../data/composers'

type Track = Profile['id']
type Playback = 'loading' | 'playing' | 'paused' | 'failed'
type Player = {
  id?: Track
  status: Playback
  position: number
  duration: number
  toggle: (id: Track) => void
  seek: (n: number) => void
  stop: () => void
}

const AudioContext = createContext<Player | null>(null)

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null)
  const active = useRef<Track | undefined>(undefined)
  const [status, setStatus] = useState<Playback>('paused')
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(0)
  function stop() {
    audio.current?.pause()
    active.current = undefined
    setStatus('paused')
    setPosition(0)
    setDuration(0)
  }
  function toggle(id: Track) {
    const el = audio.current!
    if (active.current === id && !el.paused) {
      el.pause()
      setStatus('paused')
      return
    }
    if (active.current !== id || el.error) {
      stop()
      active.current = id
      el.src = media[id].musicDemo
    }
    setStatus('loading')
    el.play().catch(error => {
      if (active.current === id && error.name !== 'AbortError') setStatus('failed')
    })
  }
  useEffect(() => {
    const end = () => audio.current?.pause()
    window.addEventListener('pagehide', end)
    return () => window.removeEventListener('pagehide', end)
  }, [])
  return <AudioContext.Provider value={{ id: active.current, position, duration, status, toggle, stop,
    seek: n => { if (audio.current && duration) audio.current.currentTime = n }
  }}>
    <audio ref={audio} preload="none"
      onTimeUpdate={e => setPosition(e.currentTarget.currentTime)}
      onLoadedMetadata={e => setDuration(e.currentTarget.duration)}
      onPlaying={() => setStatus('playing')}
      onPause={e => { if (e.currentTarget.paused && !e.currentTarget.error) setStatus('paused') }}
      onEnded={stop} onError={() => setStatus('failed')} />
    {children}
  </AudioContext.Provider>
}

export function usePlayer() {
  return useContext(AudioContext)!
}

export function Player({ composer }: { composer: Profile }) {
  const { id } = composer
  const data = media[id]
  const player = usePlayer()
  const state = id === player.id ? player.status : 'paused'
  const duration = id === player.id ? player.duration : 0
  const elapsed = id === player.id ? player.position : 0
  const playing = state === 'playing' || state === 'loading'
  const format = (t: number) => Math.floor(t/60) + ':' + String(Math.floor(t%60)).padStart(2,'0')
  return <div className="player">
    <div className="flex items-center gap-4">
      <button className="play" aria-label={playing ? '暂停试听' : '播放试听'} onClick={() => player.toggle(id)}>
        {state === 'loading' ? <LoaderCircle className="animate-spin"/> : playing ? <Pause size={18} fill="currentColor"/> : <Play size={18} fill="currentColor"/>}
      </button>
      <div className="min-w-0">
        <h4>{composer.work}</h4>
        <p className="artist">{data.performer}</p>
      </div>
    </div>
    {duration > 0 && <div className="seek flex items-center gap-3">
      {format(elapsed)}
      <input type="range" aria-label="试听进度" min="0" max={duration} step="0.1" value={elapsed}
        onChange={e => player.seek(Number(e.target.value))}/>
      {format(duration)}
    </div>}
    <div className="source-row">
      <span role="status">{state === 'failed' ? '没放出来，重试或点右边听' : '试听一下（约 30 秒）'}</span>
      <a target="_blank" rel="noreferrer" href={data.trackUrl}>Apple Music <ArrowUpRight size={13}/></a>
    </div>
  </div>
}
