import { sentence, type Scene, type Relation } from '../../packages/core/src/index.ts'
export type Target = { scene: Scene; relation: Relation }
const version = 'context-v1'
export function verify(raw: string, target: Target, model: string) {
  const invalid = () => new Error('INVALID_CANDIDATE')
  let value: unknown
  try {
    value = JSON.parse(raw)
  } catch {
    throw invalid()
  }
  if (
    !value ||
    typeof value !== 'object' ||
    Object.keys(value).sort().join(',') !== 'contextEn,explanationZh,relation,scene'
  )
    throw invalid()
  const { scene, relation, contextEn, explanationZh } = value as Record<string, unknown>
  const safe = (s: unknown): s is string =>
    typeof s === 'string' &&
    s.trim().length > 0 &&
    s.length <= 180 &&
    !/[<>\p{C}]|(?:https?:|www\.|\b[a-z0-9-]+\.[a-z]{2,}\b)/iu.test(s)
  if (
    scene !== target.scene ||
    relation !== target.relation ||
    !safe(contextEn) ||
    !safe(explanationZh) ||
    !/[a-z]/i.test(contextEn) ||
    !/\p{Script=Han}/u.test(explanationZh)
  )
    throw invalid()
  return {
    status: 'draft',
    promptVersion: version,
    model,
    ...target,
    command: sentence(target.scene, target.relation, 'command'),
    contextEn,
    explanationZh,
  }
}
export type Provider = { url?: string; key?: string; model?: string }
export async function generate(target: Target, provider: Provider, request = fetch) {
  const { url, key, model } = provider
  if (!url || !key || !model || !URL.canParse(url)) throw Error('MISSING_CONFIG')
  const endpoint = new URL(url)
  if (
    endpoint.protocol !== 'https:' ||
    endpoint.username ||
    endpoint.password ||
    endpoint.search ||
    endpoint.hash
  )
    throw Error('INVALID_ENDPOINT')
  const prompt = `Return only one JSON object with scene, relation, contextEn and explanationZh. Copy scene and relation exactly. Write one short natural English sentence situating the task without giving the answer away. Explain the target spatial relation in simple Chinese, contrasting a wrong placement. Plain text only, at most 180 characters per field.`
  const input = { ...target, command: sentence(target.scene, target.relation, 'command') }
  let response: Response
  let data: unknown
  const signal = AbortSignal.timeout(15000)
  try {
    response = await request(endpoint, {
      method: 'POST',
      redirect: 'error',
      signal,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model,
        max_tokens: 300,
        messages: [
          { role: 'system', content: prompt },
          { role: 'user', content: JSON.stringify(input) },
        ],
      }),
    })
  } catch {
    throw Error(signal.aborted ? 'TIMEOUT' : 'UNAVAILABLE')
  }
  if (!response.ok) throw Error(response.status === 429 ? 'LIMITED' : 'UNAVAILABLE')
  try {
    data = await response.json()
  } catch {
    throw Error(signal.aborted ? 'TIMEOUT' : 'INVALID_RESPONSE')
  }
  const content = (data as { choices?: { message?: { content?: unknown } }[] } | null)?.choices?.[0]
    ?.message?.content
  if (typeof content !== 'string') throw Error('INVALID_RESPONSE')
  return verify(content, target, model)
}
