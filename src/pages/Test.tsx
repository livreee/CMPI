import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, Expand, Disc3, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { questions } from '../data/questions'
import { useQuiz } from '../store'
import pyramid from '../assets/pyramid.webp'

const roman = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII']
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function Test() {
  const { index, answers, choose, back } = useQuiz()
  const [direction, setDirection] = useState(1)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const image = useRef<HTMLDialogElement>(null)
  const reduced = useReducedMotion()
  const question = questions[index]

  useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => navigate('/result', {replace:true}), reduced ? 120 : 1100)
    return () => clearTimeout(timer)
  }, [loading, navigate, reduced])

  function answer(i: number) {
    if (useQuiz.getState().index !== index) return
    setDirection(1)
    choose(i)
    if (index === questions.length-1) setLoading(true)
  }

  if (loading) return <main className="loading" role="status">
    <Disc3 size={78} strokeWidth={1.1} className="animate-spin"/>
    <h1>稍等（作曲家正在抢答）</h1>
  </main>

  return <main className="quiz">
    <div className="quiz-nav flex items-center justify-between">
      <button onClick={() => {
        if (useQuiz.getState().index !== index) return
        if (!index) return navigate('/')
        setDirection(-1)
        back()
      }}><ArrowLeft size={17}/>{index ? '上一题' : '返回首页'}</button>
      <span className="counter">{roman[index]} <em>/</em> XII</span>
      <span className="number">第 {index+1} 题 <span>/ 12</span></span>
    </div>
    <div className="progress" role="progressbar" aria-label="当前题目" aria-valuenow={index+1} aria-valuemin={1} aria-valuemax={questions.length}>
      <span style={{width:(index+1)/questions.length*100+'%'}}/>
    </div>
    <AnimatePresence mode="wait" initial={false} custom={direction} onExitComplete={()=>window.scrollTo(0,0)}>
      <motion.section key={index} className={'question' + (question.image ? ' illustrated' : '')}
        custom={direction} initial="enter" animate="center" exit="exit"
        variants={{
          enter: (d:number) => ({ opacity:0, x: reduced ? 0 : 38*d }),
          center: { opacity:1, x:0 },
          exit: (d:number) => ({ opacity:0, x: reduced ? 0 : -38*d }),
        }}
        transition={{duration:reduced?0:.16}}>
        <div className="prompt">
          <h1 aria-live="polite" aria-atomic="true">{question.text}</h1>
          {question.image && <button className="score-image" onClick={()=>image.current?.showModal()} aria-label="放大查看图 1-1">
            <img src={pyramid} alt="钢琴上方的乐谱，密集的快速音群像一座座金字塔" />
            <span>图 1-1 <Expand size={14}/></span>
          </button>}
        </div>
        <div className="choices">
          {question.options.map((option,i) => <motion.button
            type="button" key={i} aria-pressed={answers[index] === i}
            initial={reduced?false:{opacity:0,y:5}} animate={{opacity:1,y:0}}
            transition={{delay:reduced?0:i*.035, duration:reduced?0:.18}}
            onClick={() => answer(i)}>
            <span>{letters[i]}</span><span>{option.text}</span>
          </motion.button>)}
        </div>
      </motion.section>
    </AnimatePresence>
    <dialog ref={image} className="zoom" aria-label="图 1-1 完整照片" onClick={()=>image.current?.close()}>
      <img src={pyramid} alt="图 1-1 钢琴和乐谱完整照片"/><button aria-label="关闭原图"><X/></button>
    </dialog>
  </main>
}
