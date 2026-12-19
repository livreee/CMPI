import { axes, type Traits } from '../data/questions'
import { media } from '../data/media'
import type { Profile } from '../data/composers'

export async function makeCard(c: Profile, traits: Traits, match: number) {
  const portrait = new Image()
  portrait.src = media[c.id].portrait
  await Promise.all([portrait.decode(), document.fonts.ready])
  const canvas = document.createElement('canvas')
  canvas.width = 1000
  canvas.height = 1460
  const ctx = canvas.getContext('2d')!
  const gold = '#e8c685', paper = '#fff3d8'
  const text = (value: string, y: number, font: string, color=paper) => {
    ctx.textAlign = 'center'
    ctx.fillStyle = color
    ctx.font = font
    ctx.fillText(value,500,y,870)
  }
  const serif = '"Title SC", "Songti SC", "SimSun", serif'
  const wash = ctx.createRadialGradient(490,380,60,500,560,935)
  wash.addColorStop(0,'#23554a')
  wash.addColorStop(1,'#061918')
  ctx.fillStyle = wash
  ctx.fillRect(0,0,1000,1460)
  ctx.strokeStyle = gold
  ctx.strokeRect(34,34,932,1392)
  ctx.strokeRect(42,42,916,1376)
  text('CMTI  ·  古典音乐人格测试',132,'40px "Playfair", '+serif,gold)
  ctx.save()
  ctx.beginPath()
  ctx.arc(500,402,200,0,Math.PI*2)
  ctx.clip()
  ctx.drawImage(portrait,300,202,400,400)
  ctx.restore()
  ctx.beginPath()
  ctx.arc(500,402,210,0,Math.PI*2)
  ctx.lineWidth=2
  ctx.stroke()
  text(c.name,738,'600 83px '+serif)
  text(c.english,813,'56px "Pinyon Script", Georgia, serif',gold)
  text(c.nickname+'  ·  匹配度 '+match+'%',905,'38px '+serif)
  axes.forEach(([a,b,name,other],i)=>{
    const y=995+i*80
    ctx.fillStyle='#527068'
    ctx.fillRect(285,y,430,6)
    ctx.fillStyle=gold
    ctx.fillRect(285,y,4.3*traits[b],6)
    ctx.beginPath()
    ctx.arc(285+4.3*traits[b],y+3,10,0,Math.PI*2)
    ctx.fill()
    ctx.font='30px '+serif
    ctx.textAlign='right'
    ctx.fillText(name+' '+traits[a],252,y+13)
    ctx.textAlign='left'
    ctx.fillText(traits[b]+' '+other,747,y+13)
  })
  text('♪   '+c.work,1360,'32px '+serif,gold)
  return canvas.toDataURL('image/png')
}
