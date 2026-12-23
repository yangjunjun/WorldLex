import assert from 'node:assert/strict'
import test from 'node:test'
import { generate, verify } from './draft.ts'
import { relations, sentence } from '../../packages/core/src/index.ts'
import fixture from './sample.json' with { type: 'json' }
const target = { scene: 'station', relation: 'under' } as const
const config = { url: 'https://mock.invalid/chat', model: 'fixture', key: 'private-value' }
const content = JSON.stringify(fixture)
test('E01 accepts eight fixed targets but never publishes a model answer', async () => {
  for (const scene of ['study', 'station'] as const)
    for (const relation of relations) {
      const sample = JSON.stringify({
        ...fixture,
        scene,
        relation,
        contextEn: 'There is some space here.',
        explanationZh: '请对比物体与参照物的位置。',
      })
      const result = await generate({ scene, relation }, config, async (_url, options) => {
        assert.equal(options?.redirect, 'error')
        assert.equal(JSON.parse(String(options?.body)).max_tokens, 300)
        return Response.json({ choices: [{ message: { content: sample } }] })
      })
      assert.equal(result.command, sentence(scene, relation, 'command'))
      assert.equal(result.status, 'draft')
    }
})
test('E02/E03 rejects substitutions, extra fields, markup and malformed data', () => {
  const invalid = [
    { score: 1 },
    { scene: 'x' },
    { relation: 'on' },
    { contextEn: ' ' },
    { contextEn: 'a'.repeat(181) },
    { contextEn: '<script>' },
    { contextEn: 'https://example.org' },
    { explanationZh: 'English only' },
  ]
  for (const raw of [
    '',
    'null',
    '```json',
    ...invalid.map((v) => JSON.stringify({ ...fixture, ...v })),
  ]) {
    assert.throws(() => verify(raw, target, 'fixture'), /INVALID_CANDIDATE/)
  }
})
test('E04 fail closed without secrets, fallbacks or retries', async () => {
  await assert.rejects(generate(target, {}), /MISSING_CONFIG/)
  await assert.rejects(
    generate(target, { ...config, url: 'http://mock.invalid' }),
    /INVALID_ENDPOINT/,
  )
  for (const status of [429, 503, 200]) {
    let calls = 0
    await assert.rejects(
      generate(target, config, async () => {
        calls++
        return new Response(config.key, { status })
      }),
      { message: status === 429 ? 'LIMITED' : status === 503 ? 'UNAVAILABLE' : 'INVALID_RESPONSE' },
    )
    assert.equal(calls, 1)
  }
  await assert.rejects(
    generate(target, config, async () => {
      throw Error(config.key)
    }),
    { message: 'UNAVAILABLE' },
  )
})
test('E04 15 second deadline also covers the response body', async (t) => {
  const controller = new AbortController()
  t.mock.method(AbortSignal, 'timeout', (ms: number) => {
    assert.equal(ms, 15000)
    return controller.signal
  })
  await assert.rejects(
    generate(target, config, async () => {
      controller.abort()
      throw Error('aborted')
    }),
    { message: 'TIMEOUT' },
  )
  await assert.rejects(
    generate(target, config, async () => new Response('not-json')),
    { message: 'TIMEOUT' },
  )
})
test('E05 structure cannot certify a misleading explanation', () => {
  const misleading = JSON.stringify({ ...fixture, explanationZh: '箱子应放在座面上。' })
  assert.equal(verify(misleading, target, 'fixture').status, 'draft')
  assert.equal(verify(content, target, 'fixture').status, 'draft')
})
