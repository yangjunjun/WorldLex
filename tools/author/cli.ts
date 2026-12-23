import { readFile } from 'node:fs/promises'
import { scenes, relations, type Relation, type Scene } from '../../packages/core/src/index.ts'
import { generate, verify } from './draft.ts'
const [mode, scene, relation, path] = process.argv.slice(2)
if (
  (mode !== 'live' && mode !== 'check') ||
  !scene ||
  !Object.hasOwn(scenes, scene) ||
  !relations.includes(relation as Relation) ||
  (mode === 'check' && !path)
) {
  console.error(
    'Usage: pnpm ai:draft check <study|station> <on|under|left|right> <file.json>  |  pnpm ai:draft live <scene> <relation>',
  )
  process.exitCode = 1
} else {
  const target = { scene: scene as Scene, relation: relation as Relation }
  try {
    const env = process.env
    const draft =
      mode === 'check'
        ? verify(await readFile(path!, 'utf8'), target, 'offline')
        : await generate(target, {
            url: env.WORLDLEX_CHAT_URL,
            model: env.WORLDLEX_MODEL,
            key: env.WORLDLEX_API_KEY,
          })
    console.log(JSON.stringify(draft, null, 2))
  } catch (error) {
    const code = error instanceof Error ? error.message : ''
    console.error(/^([A-Z_]+)$/.test(code) ? code : 'INPUT_ERROR')
    process.exitCode = 1
  }
}
