import { Clock3, ListMusic } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useQuiz } from '../store'
import { questions } from '../data/questions'
import { Record, Spark } from '../components/Artwork'

export function Landing() {
  const { answers, reset } = useQuiz()
  const done = answers.length === questions.length
  return <main className="hero">
    <motion.div className="hero-copy" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
      <div className="eyebrow flex items-center"><span/>Classical Music Type Indicator</div>
      <h1><span className="display">CMTI<Spark/></span><span className="chinese">古典音乐人格测试</span></h1>
      <p className="tagline" lang="en">Discover Your Inner Composer</p>
      <div className="action-wrap">
        <Link className="primary start" to={done ? '/result' : '/test'} aria-label={done ? '查看结果' : answers.length ? '继续测试' : '开始测试'}>
          {done ? '查看结果' : answers.length ? '继续测试' : '开始测试'}
          <svg aria-hidden="true" width="40" height="16" viewBox="0 0 40 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M0 8H38M29 1Q32 6 38 8 32 10 29 15"/></svg>
        </Link>
        {answers.length ? <button onClick={reset} className="reset-link">清掉进度，重来一遍</button> :
          <div className="meta flex justify-center items-center">
            <span><ListMusic size={17}/>12 道题</span><i/><span><Clock3 size={15}/>3 分钟（大概）</span>
          </div>}
      </div>
    </motion.div>
    <motion.div className="hero-art" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.65}}>
      <Record/>
    </motion.div>
  </main>
}
