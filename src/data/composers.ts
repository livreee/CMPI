import type { Traits } from './questions.ts'

// 趣味坐标和人格文案均为创作。作品、演奏者、谱面和肖像出处分别见此处及 media.ts。
export interface Composer {
  id: string
  name: string
  english: string
  years: string
  traits: Traits
  nickname: string
  description: string
  work: string
  note: string
}

export const composers = [
  {
    id: 'rachmaninoff', name: '拉赫玛尼诺夫', english: 'Sergei Rachmaninoff', years: '1873–1943',
    traits: { M: 80, E: 20, S: 60, C: 40, T: 70, I: 30, L: 90, R: 10 },
    nickname: '深夜九十九条语音',
    description: '别人问你怎么了，你回了一个“嗯”。点开输入框，好家伙，底稿居然有三个乐章。你愿意花好几天挑一首歌发过去，还要装作是随机播放到的。',
    work: '第二钢琴协奏曲 · 第一乐章',
    note: '完整版开头，钢琴把一串和弦从轻敲到响，像远处的钟越走越近。等那条长长的主旋律终于出现，唱主角的是乐队，钢琴反倒忙着铺开一大片琶音。',
  },
  {
    id: 'shostakovich', name: '肖斯塔科维奇', english: 'Dmitri Shostakovich', years: '1906–1975',
    traits: { M: 90, E: 10, S: 30, C: 70, T: 40, I: 60, L: 50, R: 50 },
    nickname: '面无表情的气氛组',
    description: '全场笑得东倒西歪，你扶了一下眼镜，继续讲下一句。回家的路上大家才品出来，你刚才好像也在说一件特别难过的事。懂你的人会在那一拍停顿里接住你。',
    work: '第二圆舞曲',
    note: '曲名里这个“第二”可太会误导人了。它出自《第一混合乐队组曲》（Suite for Variety Orchestra No. 1），过去常被误认成《第二爵士组曲》里的曲子。听那三拍子，脚下在跳舞，嘴角却没怎么笑。',
  },
  {
    id: 'prokofiev', name: '普罗科菲耶夫', english: 'Sergei Prokofiev', years: '1891–1953',
    traits: { M: 40, E: 60, S: 50, C: 50, T: 20, I: 80, L: 30, R: 70 },
    nickname: '重音突袭专家',
    description: '你特别享受大家等着你说 A，你却郑重其事掏出一颗土豆的瞬间。看似临时起意，其实包袱放在哪一拍、谁会先笑，你出门前就排练过了。',
    work: '罗密欧与朱丽叶 · 骑士之舞',
    note: '这段重得像穿了铁靴的音乐，是芭蕾舞剧《罗密欧与朱丽叶》第一幕的第 13 曲。听低音的步子，再去追上面大幅度跳进的旋律，舞会现场的气压一下就低了。',
  },
  {
    id: 'tchaikovsky', name: '柴可夫斯基', english: 'Pyotr Ilyich Tchaikovsky', years: '1840–1893',
    traits: { M: 85, E: 15, S: 70, C: 30, T: 60, I: 40, L: 95, R: 5 },
    nickname: '眼泪也要准时进拍',
    description: '你连伤心都有完整的起承转合。聚会时负责给所有人拍合照，散场后一个人坐在末班车上，看着刚拍的照片，突然就有点想念十分钟前了。',
    work: 'B 小调第六交响曲《悲怆》· 第四乐章',
    note: '第三乐章热闹得让人想起立鼓掌，老柴却在后面接了一个“哀伤的柔板”。仔细听终乐章开头，第一、第二小提琴轮流拼出那条下行旋律，少一边都唱不完整。',
  },
  {
    id: 'mahler', name: '马勒', english: 'Gustav Mahler', years: '1860–1911',
    traits: { M: 80, E: 20, S: 40, C: 60, T: 50, I: 50, L: 85, R: 15 },
    nickname: '脑内常驻交响乐团',
    description: '等公交的时候，一片叶子掉了下来。你的脑子已经从小学放学的路口一路剪辑到宇宙尽头。车来了，你还在给那片叶子配弦乐。',
    work: '第五交响曲 · 第四乐章',
    note: '这首交响曲一开场就有嘹亮的小号。到了第四乐章“小柔板”，马勒把舞台留给弦乐和竖琴。试着在长长的弦乐下面找一找，谁在悄悄拨水花？',
  },
  {
    id: 'ravel', name: '拉威尔', english: 'Maurice Ravel', years: '1875–1937',
    traits: { M: 30, E: 70, S: 90, C: 10, T: 60, I: 40, L: 70, R: 30 },
    nickname: '细节控总导演',
    description: '“随便穿穿”是你提前三天定好的第三套方案。你很享受把同一件小事一遍遍做好，直到有人突然抬头说，咦，刚才这里是不是亮了一点？',
    work: '波莱罗舞曲',
    note: '盯住小军鼓，它几乎从头到尾都在重复同一个节奏型。旋律从长笛传给单簧管，又换上别的音色。越听越热闹，靠的是乐器的接力和叠加。',
  },
  {
    id: 'bach', name: '巴赫', english: 'Johann Sebastian Bach', years: '1685–1750',
    traits: { M: 57, E: 43, S: 94, C: 6, T: 85, I: 15, L: 31, R: 69 },
    nickname: '万物皆可列成表',
    description: '群聊里七个人同时说话，你能精准回复每一个人，还顺便把周末的车票买了。你最舒服的瞬间，就是各干各的几条线，忽然在同一个地方碰头。',
    work: '第一无伴奏大提琴组曲 · 前奏曲',
    note: '现场只要一把大提琴。开头那些起起落落的音把和弦拆开来奏。试着只跟每组最下面的音走，再听一遍上面的线条，耳朵会自己把它们织到一起。',
  },
  {
    id: 'beethoven', name: '贝多芬', english: 'Ludwig van Beethoven', years: '1770–1827',
    traits: { M: 36, E: 64, S: 76, C: 24, T: 38, I: 62, L: 22, R: 78 },
    nickname: '今天非得把门敲开',
    description: '你常挂在嘴边的“最后试一次”，朋友们已经听了十七次。遇到卡住的地方，你会换个角度、换只手、换个调，直到那个让人头疼的开头变成你的招牌。',
    work: '第五交响曲 · 第一乐章',
    note: '“短短短长”这四个音就是一个动机，可以理解成音乐里的一小粒种子。别只等开头的“噔噔噔噔”，往后听，乐器和音高换了，这个节奏又冒出来了。',
  },
  {
    id: 'debussy', name: '德彪西', english: 'Claude Debussy', years: '1862–1918',
    traits: { M: 69, E: 31, S: 27, C: 73, T: 16, I: 84, L: 79, R: 21 },
    nickname: '擅长听出空气的颜色',
    description: '朋友问你今天怎么样，你发了一张傍晚六点四十七分的天。过了一会儿又发一张，因为刚才那张的蓝有点太响了。你有一套自己的表达方式，偶尔才附翻译。',
    work: '贝加摩组曲 · 月光',
    note: '《月光》在《贝加摩组曲》里排第三，夹在小步舞曲和帕斯皮耶舞曲之间。谱面是 9/8 拍，试着把九个八分音符分成三组，感受那种一晃一晃的大拍子。',
  },
  {
    id: 'brahms', name: '勃拉姆斯', english: 'Johannes Brahms', years: '1833–1897',
    traits: { M: 79, E: 21, S: 72, C: 28, T: 76, I: 24, L: 49, R: 51 },
    nickname: '已读，正在写第八稿',
    description: '你把“很想见你”删了又写，最后发出去一句“票多了一张”。其实座位挑了两个星期，连中场去哪边排队买咖啡都踩好了点。收到那张票的人会懂的。',
    work: '第五号匈牙利舞曲',
    note: '我们常听到热热闹闹的管弦乐版，这组舞曲最初却是给钢琴四手联弹写的。听听突然放慢又冲出去的地方，想象四只手同坐一张琴凳，谁敢先加速？',
  },
  {
    id: 'chopin', name: '肖邦', english: 'Frédéric Chopin', years: '1810–1849',
    traits: { M: 68, E: 32, S: 44, C: 56, T: 39, I: 61, L: 98, R: 2 },
    nickname: '一句晚安拐了八个弯',
    description: '你对一句话结尾的标点特别敏感。“好哦”和“好哦。”之间至少隔着三次转调。碰到愿意等你慢慢说完的人，你会把藏在句尾的小心思全弹给对方听。',
    work: '降 E 大调夜曲 · Op. 9 No. 2',
    note: '这首夜曲用的是 12/8 拍。留心右手那句熟悉的旋律，每次回来都悄悄多绕几个音。左手还在稳稳地晃，右手已经开始给同一句话换语气了。',
  },
  {
    id: 'mozart', name: '莫扎特', english: 'Wolfgang Amadeus Mozart', years: '1756–1791',
    traits: { M: 14, E: 86, S: 51, C: 49, T: 64, I: 36, L: 56, R: 44 },
    nickname: '把难题讲成笑话的人',
    description: '你一进门，空气就轻了两斤。你知道大家什么时候快听不下去了，总能恰到好处丢一个梗，把跑掉的注意力全捡回来。散会之后才有人发现，最难的部分你已经讲完了。',
    work: 'G 大调弦乐小夜曲 · 第一乐章',
    note: '这首《弦乐小夜曲》的编号是 K. 525。开场弦乐齐刷刷把音往上抛，紧接着又往下跳。你可以边听边比画旋律的方向，看手指会在哪一拍掉头。',
  },
] as const satisfies readonly Composer[]

export type Profile = typeof composers[number]
