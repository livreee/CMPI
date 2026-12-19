import { axes, questions, type Traits } from '../data/questions.ts'
import { composers } from '../data/composers.ts'

export function calculateResult(answers: readonly number[]) {
  if (answers.length !== questions.length || questions.some((q, i) =>
    !Number.isInteger(answers[i]) || !q.options[answers[i]])) {
    throw new RangeError('请先完成全部题目')
  }

  const traits = {} as Traits
  for (const [left, right] of axes) {
    let total = 0, lower = 0, upper = 0
    for (const [i, question] of questions.entries()) {
      const values = question.options.map(o => o.scores[left] ?? 0)
      total += values[answers[i]]
      lower += Math.min(...values)
      upper += Math.max(...values)
    }
    traits[left] = upper === lower ? 50 : Math.round(100 * (total - lower) / (upper - lower))
    traits[right] = 100 - traits[left]
  }

  const ranked = composers.map(composer => {
    // 每对坐标互补，只取一侧算距离，避免重复加权。
    const distance = Math.hypot(...axes.map(([key]) => traits[key] - composer.traits[key]))
    // 四维超立方体的最大距离为 200。相似度并非统计概率。
    const match = Math.round(100 / (1 + distance / 200))
    return { composer, distance, match }
  }).sort((a, b) => a.distance - b.distance)

  return { traits, first: ranked[0], second: ranked[1] }
}
