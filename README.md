# CMTI 古典音乐人格测试

[打开测试](https://livreee.github.io/CMPI/) · [下载单文件网页](https://github.com/livreee/CMPI/raw/refs/heads/gh-pages/index.html)

练琴时偶遇神秘胡夫金字塔，你会先分析和声，还是尝一口？选完 12 道情境题，看你与哪两位作曲家最合拍。测试仅供娱乐。

- 每题 3 至 6 个选项。首题点击谱例可查看整张照片。
- 进度只保存在当前浏览器的本地存储里。可返回改选、继续作答或重新测试。
- 点击首页唱片、右下角声音按钮或图鉴里的播放键，试听约 30 秒的作品片段。不会自动播放。
- 结果页有主匹配、第二匹配、四组倾向对照、作品听赏和出处。可以生成并下载 PNG 结果卡。
- 单文件可直接用浏览器打开。图片、字体、题目和计算逻辑都已内嵌。试听与查阅外部资料需要联网。

## 本地开发

使用 Node.js 22.18+ 或 24 及 npm。

```sh
npm ci
npm run dev
```

`npm test` 检查计分、异常答案与全部人格的可达性。运行 `npm run build` 做 TypeScript 检查并生成 `dist/index.html`。运行 `npm run preview` 预览构建结果。

主分支存放源码。拥有仓库写入权限时，运行 `npm run deploy` 可重新构建并发布到 `gh-pages` 分支。GitHub Pages 的发布来源为该分支的根目录。路由使用 `#/`、`#/test`、`#/result`，支持子目录和单文件打开。

## 改题和改结果

| 文件 | 可编辑内容 |
| --- | --- |
| [questions.ts](src/data/questions.ts) | 题干、选项和各维度分值 |
| [composers.ts](src/data/composers.ts) | 作曲家、坐标、人格描述、曲名、听赏提示 |
| [media.ts](src/data/media.ts) | 肖像、作品资料、试听和演奏者 |
| [calculateResult.ts](src/utils/calculateResult.ts) | 标准化、匹配度与前两名 |
| [store.ts](src/store.ts) | 本机进度及版本号。调整题目顺序或选项含义后请递增版本号 |
| [pages](src/pages/) | 首页、答题、结果页 |
| [shareCard.ts](src/utils/shareCard.ts) | 分享卡版式 |

四组倾向分别是内省 / 外放、严谨 / 随性、传承 / 先锋、旋律 / 节奏。每个选项可影响多个维度。按每个维度所有题目的最低和最高可能总分映射到 0 至 100，另一端与它相加为 100。对四个独立坐标计算欧几里得距离，按距离从小到大取前两位。展示值为 `round(100 / (1 + 距离 / 200))`。相似度独立计算，不能视为概率。

## 内容与素材

题目和性格文案采用情境喜剧的写法。人格坐标是为测试设计的，不代表对作曲家本人的心理测量。作品信息可通过结果页及图鉴内的 [IMSLP](https://imslp.org/) 链接查阅。互动形式参考 [SBTI](https://www.xutoso.com/sbti/)。

第一题照片由出题人提供。作曲家肖像取自各自的 IMSLP 人物页，经过裁切和调色。巴赫、莫扎特、贝多芬使用历史画作，其余为照片。首页唱片标签使用了贝多芬肖像。录音试听由 Apple 在线提供，页面链接到对应的 Apple Music 曲目，仓库不包含录音文件。外部音源可能随地区或平台调整而失效，可以在 `media.ts` 更新。

字体使用 Playfair Display、Inter、Cormorant Garamond、Pinyon Script 及思源宋体系的 Noto Serif SC 标题子集。授权信息见 [licenses](licenses/)。图标使用 Lucide。页面基于 React、Vite、TypeScript、Tailwind CSS、Framer Motion 和 Zustand。
