import test from 'node:test'
import assert from 'node:assert/strict'
import { answer, createRound, relations, report, sentence } from './index.ts'
test('R01 render the right objects and prepositions for each scene', () => {
  const words = ['on', 'under', 'to the left of', 'to the right of']
  relations.forEach((r, i) => {
    assert.equal(sentence('study', r), `The ball is ${words[i]} the desk.`)
    assert.equal(sentence('station', r, 'command'), `Put the suitcase ${words[i]} the bench.`)
  })
})
test('R02 a round is a permutation even at both random extremes', () => {
  for (const n of [0, 0.23, 0.55, 1 - Number.EPSILON]) {
    const round = createRound(() => n)
    assert.deepEqual(new Set(round.map((t) => t.goal)), new Set(relations))
    assert.equal(round.length, 4)
    assert.deepEqual(report(round), { score: 0, review: [], done: false })
  }
  assert.equal(report([]).done, false)
  assert.equal(report(Array(4).fill(answer({ goal: 'on' }, 'on'))).done, false)
})
test('R03 all placement combinations keep the first answer and lock successes', () => {
  for (const goal of relations)
    for (const choice of relations) {
      const first = answer({ goal }, choice)
      const fixed = answer(first, goal)
      assert.equal(fixed.first, choice)
      assert.equal(fixed.selected, goal)
      assert.equal(answer(fixed, choice), fixed)
    }
})
test('R03 a corrected miss counts once across the entire session', () => {
  const round = relations.map((goal) =>
    answer(answer({ goal }, goal === 'under' ? 'on' : goal), goal),
  )
  assert.deepEqual(report(round), { score: 3, review: ['under'], done: true })
  assert.equal(report(createRound()).score, 0)
})
