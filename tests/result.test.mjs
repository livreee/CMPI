import { test } from 'node:test'
import assert from 'node:assert/strict'
import { axes, questions } from '../src/data/questions.ts'
import { composers } from '../src/data/composers.ts'
import { calculateResult } from '../src/utils/calculateResult.ts'

test('12 questions and 12 distinct, complete profiles', () => {
  assert.equal(questions.length, 12)
  assert.equal(questions[0].options.length, 6)
  assert.equal(new Set(composers.map(c => c.id)).size, 12)
  for (const composer of composers) {
    for (const [a,b] of axes) assert.equal(composer.traits[a]+composer.traits[b],100)
  }
})

test('incomplete, extra and out-of-range answers are rejected', () => {
  for (const a of [[], Array(13).fill(0), Array(12).fill(8), Array(12).fill(-1), Array(12).fill(0.5)]) {
    assert.throws(() => calculateResult(a), RangeError)
  }
})

test('all coordinates reach both endpoints, matches use the two shortest distances', () => {
  for (const [key, other] of axes) {
    for (const extreme of [Math.min, Math.max]) {
      const choices = questions.map(q => {
        const v = q.options.map(o => o.scores[key] ?? 0)
        return v.indexOf(extreme(...v))
      })
      const { traits, first, second } = calculateResult(choices)
      assert.equal(traits[key], extreme(0, 100))
      assert.equal(traits[key]+traits[other],100)
      const d = composers.map(c => axes.reduce((sum,[k])=>sum+(traits[k]-c.traits[k])**2,0)).sort((a,b)=>a-b)
      assert.equal(Math.round(first.distance**2),d[0])
      assert.equal(Math.round(second.distance**2),d[1])
      assert.ok(first.match >= second.match && second.match > 0 && first.match <= 100)
    }
  }
})

test('all composers can be the closest match', () => {
  let seed = 440
  const hits = new Set()
  for (let i=0; i<25000 && hits.size < composers.length; i++) {
    const choices = questions.map(q => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      return Math.floor(seed / 2**32 * q.options.length)
    })
    hits.add(calculateResult(choices).first.composer.id)
  }
  assert.deepEqual(hits,new Set(composers.map(c=>c.id)))
})
