<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import {
  answer,
  createRound,
  report,
  phrases,
  relations,
  sentence,
  type Relation,
  type Trial,
} from '@worldlex/core'
import Scene from './Scene.vue'

const phase = ref<'learn' | 'place' | 'result'>('learn')
const example = ref<Relation>('on')
const chinese = ref(true)
const round = ref<Trial[]>([])
const index = ref(0)
const trial = computed(() => round.value[index.value])
const correct = computed(() => !!trial.value && trial.value.selected === trial.value.goal)
const result = computed(() => report(round.value))
const title = ref<HTMLElement>()
function focusTitle() {
  nextTick(() => title.value?.focus())
}
function start() {
  round.value = createRound()
  index.value = 0
  phase.value = 'place'
  focusTitle()
}
function learn() {
  phase.value = 'learn'
  focusTitle()
}
function place(p: Relation) {
  if (!trial.value || phase.value !== 'place' || correct.value) return
  round.value[index.value] = answer(trial.value, p)
  if (correct.value) nextTick(() => document.getElementById('continue')?.focus())
}
function advance() {
  if (!correct.value) return
  if (result.value.done) phase.value = 'result'
  else index.value++
  focusTitle()
}
</script>

<template>
  <header>
    <div class="brand">
      <svg width="37" height="38" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M3 9 18 15V36L3 29ZM37 9 22 15V36L37 29Z" fill="#6546db" />
        <circle cx="20" cy="7" r="6" fill="#ff813c" /></svg
      >WorldLex
    </div>
    <span>空间实验室</span>
  </header>
  <main>
    <div class="top">
      <p class="overline">SPATIAL RELATIONS</p>
      <h1 ref="title" tabindex="-1">
        {{
          phase === 'learn'
            ? '球在哪里？'
            : phase === 'place'
              ? '把行李箱放到指定位置'
              : '本轮练习结果'
        }}
      </h1>
    </div>
    <section v-if="phase !== 'result'" class="workspace">
      <div class="illustration">
        <Scene
          :scene="phase === 'learn' ? 'study' : 'station'"
          :position="phase === 'learn' ? example : trial?.selected"
          :locked="correct"
          @place="place"
        />
        <div class="caption">
          <b>{{ phase === 'learn' ? '书房 · Study' : '车站 · Station' }}</b><span>{{
            phase === 'learn' ? '左右以画面为准' : '点击画面中的 + 放置行李箱'
          }}</span>
        </div>
      </div>
      <div v-if="phase === 'learn'" class="panel">
        <div class="meta">
          观察与对照
          <button class="toggle" :aria-pressed="chinese" @click="chinese = !chinese">
            中文释义 <i></i>
          </button>
        </div>
        <h2 aria-live="polite" lang="en">
          The ball is <em>{{ phrases[example].en }}</em> the desk.
        </h2>
        <div class="choices">
          <button
            v-for="p in relations"
            :key="p"
            :aria-pressed="example === p"
            @click="example = p"
          >
            <b lang="en">{{ phrases[p].en }}</b><span v-show="chinese">{{ phrases[p].zh }}</span>
          </button>
        </div>
        <button class="primary" @click="start">换个场景练一练</button>
      </div>
      <div v-else-if="trial" class="panel">
        <div class="meta">
          独立练习 · {{ index + 1 }} / 4<button class="text" @click="learn">退出练习</button>
        </div>
        <h2 lang="en">{{ sentence('station', trial.goal, 'command') }}</h2>
        <div role="status" class="response" :class="{ yes: correct }">
          <template v-if="correct"
            >位置正确！<br /><span lang="en">{{ sentence('station', trial.goal) }}</span></template
          >
          <template v-else-if="trial.selected"
            >你选的是 {{ phrases[trial.selected].en }}（{{ phrases[trial.selected].zh }}），目标是
            {{ phrases[trial.goal].en }}（{{ phrases[trial.goal].zh }}）。再试一次。</template
          >
          <template v-else
            >读英文指令，选择对应的位置。<br />左右以画面为准，只记录第一次选择。</template
          >
        </div>
        <button id="continue" class="primary" :disabled="!correct" @click="advance">
          {{ index === 3 ? '查看结果' : '下一题' }}
        </button>
      </div>
    </section>
    <section v-else class="summary">
      <div class="score">{{ result.score }} / 4</div>
      <h2>首次选择正确</h2>
      <p v-if="result.review.length">
        建议再练习 {{ result.review.map((r) => phrases[r].en).join('、') }}
      </p>
      <p v-else>四个位置都找对了。试着用英语说出行李箱的位置。</p>
      <button class="primary" @click="start">再练一轮</button
      ><button class="text" @click="learn">返回书房</button>
    </section>
  </main>
</template>
