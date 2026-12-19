import label from '../assets/label.webp'
import { usePlayer } from './Audio'

export function Lyre() {
  return <svg width="36" height="40" viewBox="0 0 44 48" fill="none" stroke="currentColor" strokeWidth="1.55" aria-hidden="true">
    <path fill="currentColor" stroke="none" d="M22 0q.7 6.8 5.6 8Q22.7 9 22 15 21.3 9 16.4 8 21.3 6.8 22 0Z"/>
    {[0,1].map(i => <g key={i} transform={i?'translate(44) scale(-1 1)':''}>
      <path d="M22 39C9 38 -1 31 6 18L10 10Q12 4 7 6C4 7 5 12 8 10M13 36Q3 30 10 18Q13 12 12 8"/>
      <path d="M4 17C.7 26 8 32 13 33Q20 35 22 41C21 35 17 34 12 31Q4 27 4 17" fill="currentColor" strokeWidth=".5"/>
      <path d="M13 15H22M15 16V32M18.5 16V34M22 15V37M12 45Q18 43 18 38M11 45H22"/>
    </g>)}
    <path d="M11 14H33M14 42H30M9 47H35"/>
  </svg>
}

export function Spark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 40 50" fill="currentColor" aria-hidden="true">
    <path d="M20 0C21.5 20 23 23 40 25 23 27 21.5 30 20 50 18.5 30 17 27 0 25 17 23 18.5 20 20 0"/>
  </svg>
}

export function Staff() {
  return <div className="staff" aria-hidden="true">
    <svg width="100%" height="100%" viewBox="0 0 1440 820" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id="staff" x2="1" y2="0">
          <stop stopColor="#d9b870" stopOpacity=".5"/>
          <stop offset=".2" stopColor="#d9b870" stopOpacity=".03"/>
          <stop offset=".34" stopColor="#d9b870" stopOpacity=".06"/>
          <stop offset=".5" stopColor="#efd18d" stopOpacity=".56"/>
          <stop offset=".8" stopColor="#d9b870" stopOpacity=".29"/>
          <stop offset="1" stopColor="#ffe3a5" stopOpacity=".68"/>
        </linearGradient>
        <g id="note">
          <ellipse rx="9" ry="5.6" transform="rotate(-26)" fill="currentColor"/>
          <path d="M7.7 -2V-43" stroke="currentColor" strokeWidth="2.2"/>
        </g>
        <g id="quaver">
          <use href="#note"/>
          <path d="M7 -43Q10 -35 18 -31Q28 -22 17 -8Q23 -22 8 -30" fill="currentColor"/>
        </g>
        <g id="pair">
          <use href="#note"/><use href="#note" x="32" y="-10"/>
          <path d="M7 -43L40 -53V-46L7 -36Z" fill="currentColor"/>
        </g>
      </defs>
      <g className="score">
        {[0,1,2,3,4].map(i=><path key={i} d={`M -50 ${475+24*i} C 315 ${825-7*i} 533 ${850+15*i} 769 ${426+12*i} S 1190 ${34+7*i} 1490 ${247+23*i}`} stroke="url(#staff)" strokeWidth="1.15"/>)}
        <path stroke="url(#staff)" opacity=".55" d="M-8 522Q 429 1074 780 454T1470 243"/>
        <g color="#e5c888">
          <use href="#pair" transform="translate(27 620) rotate(28) scale(1.07)" opacity=".4"/>
          <use href="#note" transform="translate(119 674) rotate(22)" opacity=".23"/>
          <use href="#quaver" transform="translate(549 704) rotate(-19) scale(.9)" opacity=".37"/>
          <use href="#pair" transform="translate(622 653) rotate(-20) scale(.87)" opacity=".54"/>
          <use href="#note" transform="translate(699 570) rotate(-17) scale(.86)" opacity=".59"/>
          <use href="#quaver" transform="translate(1350 241) rotate(20)" opacity=".65"/>
          <use href="#note" transform="translate(1421 279) rotate(30)" opacity=".57"/>
        </g>
      </g>
    </svg>
  </div>
}

function Tonearm() {
  return <svg className="arm" viewBox="0 0 620 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="brass">
        {['#3b260f','#a9864c','#ffe8b1','#ebc482','#af8044','#826034','#e0b46b','#5b3619'].map((c,i)=><stop key={i} offset={i/7} stopColor={c}/>)}
      </linearGradient>
      <linearGradient id="ebony">
        {['#0d1010','#2f3230','#5d5a4f','#202320','#080907','#343431'].map((c,i)=><stop key={i} offset={i/5} stopColor={c}/>)}
      </linearGradient>
      <linearGradient id="pipe" gradientUnits="userSpaceOnUse" x1="509" y1="347" x2="524" y2="350">
        {['#6d4728','#d6a761','#ffe4a6','#fff2ce','#c28e48','#6e4923','#e1ba74','#41230c'].map((c,i)=><stop key={i} offset={i/7} stopColor={c}/>)}
      </linearGradient>
      <radialGradient id="knob" cx="0.28" cy="0.2" r=".82">
        <stop stopColor="#fff1b8"/><stop offset=".44" stopColor="#cea262"/><stop offset=".7" stopColor="#926132"/><stop offset="1" stopColor="#ffdb8d"/>
      </radialGradient>
      <path id="shaft" d="M563 113L517 343Q514 362 500 377L462 418"/>
    </defs>
    <g transform="translate(563 113) rotate(11.31)">
      <circle r="53" fill="#0e1513" stroke="url(#brass)" strokeWidth="4"/>
      <circle r="47" stroke="#c19b5d" strokeWidth="1"/>
      <circle r="41" stroke="url(#knob)" strokeWidth="5" fill="url(#ebony)"/>
      <circle r="33" stroke="#9a7a48" strokeWidth="2"/>
      <rect x="-10" width="20" y="-81" height="89" fill="url(#brass)"/>
      <rect x="-18" y="-94" width="36" height="45" rx="4" fill="url(#ebony)" stroke="#997742"/>
      {[-90,-86,-59,-54].map(y=><path key={y} d={`M-18 ${y}H18`} stroke="#ccb17a" strokeWidth="1.3"/>)}
      <rect x="-25" y="-83" width="50" height="20" rx="3" fill="url(#brass)" stroke="#785320"/>
    </g>
    <use href="#shaft" stroke="#301e10" strokeWidth="18"/>
    <use href="#shaft" stroke="url(#pipe)" strokeWidth="15"/>
    <path d="M518 337Q515 361 500 377L462 418" stroke="#b28850" strokeWidth="14"/>
    <path d="M515 339Q511 361 497 375L460 416" stroke="#ffdfa4" strokeWidth="4"/>
    <path d="M522 345Q518 367 503 381L465 422" stroke="#624825" strokeWidth="4"/>
    <g transform="translate(563 113) rotate(11.31)">
      <rect x="-13" width="26" y="1" height="65" rx="3" fill="url(#ebony)" stroke="#8a6a40"/>
      <path d="M-13 48H13M-13 55H13" stroke="#e1bd80" strokeWidth="3"/>
      <rect x="-35" width="70" y="-12" height="24" rx="4" fill="url(#brass)" stroke="#8a6a40"/>
      <circle r="27" fill="url(#knob)" stroke="#231b11" strokeWidth="2"/>
      <circle r="21" stroke="#705330" fill="url(#ebony)" strokeWidth="2"/>
      <circle r="14" fill="url(#knob)"/>
      <circle r="5" stroke="#805428"/><path d="M-4 -2L4 2" stroke="#423015" strokeWidth="2"/>
    </g>
    <g transform="translate(488 390) rotate(43)">
      <rect x="-11" y="-13" width="22" height="29" rx="2" fill="url(#ebony)" stroke="#a48556"/>
      <path d="M-11 -8H11M-11 4H11" stroke="#e3bb7c" strokeWidth="3"/>
      <rect x="-10" y="34" width="20" height="44" fill="#10100e" stroke="#1b160d"/>
      <path fill="url(#brass)" d="M-11 10H11L17 29V71H-17V29Z" stroke="#5a401c" strokeWidth="2"/>
      <path d="M-16 33H16V64H-16Z" fill="url(#ebony)" stroke="#aa8447"/>
      <path d="M17 31L39 21V25L17 38Z" fill="#cea467" stroke="#f1cf97"/>
      <path d="M-9 43H9M-9 48H9M-9 53H9" stroke="#c8ac79" strokeWidth="1.7"/>
      <circle cy="23" r="4" fill="#352918" stroke="#ebcd87"/>
    </g>
  </svg>
}

export function Record() {
  const { status, id, toggle } = usePlayer()
  const playing = id === 'beethoven' && (status === 'playing' || status === 'loading')
  return <button className={'turntable' + (playing ? ' spinning' : '')} aria-label={playing ? '暂停贝多芬第五交响曲' : '试听贝多芬第五交响曲'} onClick={()=>toggle('beethoven')}>
    <span className="disc" aria-hidden="true">
      <span className="label">
        <img src={label} alt="" />
        <svg viewBox="0 0 200 200" fill="none">
          <defs>
            <path id="arc" d="M16 100A84 84 0 0 1 184 100"/>
            <path id="title" d="M10 100A90 90 0 0 0 190 100"/>
          </defs>
          <circle cx="100" cy="100" r="96" strokeWidth="1.5" stroke="currentColor"/>
          <circle cx="100" cy="100" r="93.5" strokeWidth=".7" stroke="currentColor"/>
          <g fill="currentColor" textAnchor="middle" fontFamily="Georgia,serif" fontWeight="bold">
            <text fontSize="7" letterSpacing="2.7"><textPath href="#arc" startOffset="50%">CLASSICAL RECORDS</textPath></text>
            <text fontSize="11.3" letterSpacing="2.2"><textPath href="#title" startOffset="50%">LUDWIG VAN BEETHOVEN</textPath></text>
            <text fontSize="12" x="20" y="97">✦</text><text fontSize="12" x="180" y="97">✦</text>
          </g>
        </svg>
      </span>
    </span>
    <Tonearm/>
    <Spark className="glint a"/><Spark className="glint b"/><Spark className="glint c"/><Spark className="glint d"/>
  </button>
}
