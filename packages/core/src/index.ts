export const relations = ['on', 'under', 'left', 'right'] as const
export type Relation = (typeof relations)[number]
export const scenes = {
  study: { object: 'ball', anchor: 'desk' },
  station: { object: 'suitcase', anchor: 'bench' },
} as const
export type Scene = keyof typeof scenes
export const phrases: Record<Relation, { en: string; zh: string }> = {
  on: { en: 'on', zh: '在上面' },
  under: { en: 'under', zh: '在下面' },
  left: { en: 'to the left of', zh: '在左边' },
  right: { en: 'to the right of', zh: '在右边' },
}
export function sentence(
  scene: Scene,
  relation: Relation,
  kind: 'command' | 'statement' = 'statement',
) {
  const { object, anchor } = scenes[scene]
  const start = kind === 'command' ? `Put the ${object}` : `The ${object} is`
  return `${start} ${phrases[relation].en} the ${anchor}.`
}

export interface Trial {
  readonly goal: Relation
  readonly selected?: Relation
  readonly first?: Relation
}
export function createRound(random = Math.random): Trial[] {
  const list = [...relations]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[list[i], list[j]] = [list[j]!, list[i]!]
  }
  return list.map((goal) => ({ goal }))
}
export function answer(trial: Trial, choice: Relation): Trial {
  if (trial.selected === trial.goal || !relations.includes(choice)) return trial
  return { ...trial, first: trial.first ?? choice, selected: choice }
}
export function report(round: readonly Trial[]) {
  const completed = round.filter((t) => t.goal === t.selected)
  return {
    score: completed.filter((t) => t.first === t.goal).length,
    review: completed.filter((t) => t.first !== t.goal).map((t) => t.goal),
    done:
      completed.length === relations.length &&
      round.length === relations.length &&
      new Set(completed.map((t) => t.goal)).size === relations.length,
  }
}
