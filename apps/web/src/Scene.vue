<script setup lang="ts">
import { relations, phrases, type Relation, type Scene } from '@worldlex/core'
import Room from './Room.vue'
import Station from './Station.vue'
const props = defineProps<{ scene: Scene; position?: Relation; locked?: boolean }>()
defineEmits<{ place: [position: Relation] }>()
const points: Record<Scene, Record<Relation, [number, number]>> = {
  study: { on: [400, 196], under: [400, 347], left: [165, 347], right: [635, 347] },
  station: { on: [345, 195], under: [345, 360], left: [82, 360], right: [650, 360] },
}
function positionStyle(key: Relation) {
  const [x, y] = points[props.scene][key]
  return { left: x / 8 + '%', top: y / 4.5 + '%' }
}
</script>
<template>
  <div class="scene" :class="scene">
    <Room v-if="scene === 'study'" /><Station v-else />
    <div
      v-if="position"
      :style="positionStyle(position)"
      class="object"
      :class="scene === 'study' ? 'ball' : 'case'"
      aria-hidden="true"
    ></div>
    <template v-if="scene === 'station'">
      <button
        v-for="p in relations"
        :key="p"
        class="target"
        :class="{ filled: p === position }"
        :style="positionStyle(p)"
        :aria-label="'放到长椅' + phrases[p].zh.slice(1)"
        :disabled="locked"
        @click="$emit('place', p)"
      >
        <span>+</span>
      </button>
    </template>
  </div>
</template>
<style scoped>
.scene {
  position: relative;
  overflow: hidden;
  border-radius: 22px;
  isolation: isolate;
}
svg {
  width: 100%;
  display: block;
}
.object,
.target {
  position: absolute;
  transform: translate(-50%, -50%);
}
.object {
  width: 8.5%;
  aspect-ratio: 1;
  pointer-events: none;
}
.ball {
  border-radius: 50%;
  background: radial-gradient(
    circle at 29% 22%,
    #fff7d0 0%,
    #ffaa38 14%,
    #fa661f 45%,
    #d93716 78%,
    #ff9248
  );
  box-shadow: 0 4px 3px #63312332;
  transition:
    left 0.48s,
    top 0.48s;
}
.case {
  background:
    repeating-linear-gradient(90deg, transparent 0 15%, #ffffff45 16% 22%, transparent 23% 36%),
    #ff6a38;
  border: solid 3px #8e3427;
  border-radius: 19%;
  box-shadow:
    inset -4px -4px #c93127,
    0 4px #3a3257;
}
.case:before {
  content: '';
  position: absolute;
  border: 3px solid #302848;
  width: 39%;
  height: 22%;
  top: -28%;
  left: 26%;
  border-radius: 30% 30% 0 0;
}
.target {
  display: grid;
  place-items: center;
  width: max(44px, 9%);
  aspect-ratio: 1;
  background: none;
  border: 0;
  padding: 0;
  border-radius: 50%;
  color: #4631a7;
}
.target span {
  display: grid;
  place-items: center;
  width: 73%;
  aspect-ratio: 1;
  border-radius: 50%;
  line-height: 1;
  font-size: clamp(21px, 3vw, 32px);
  font-weight: 500;
  background: #ffffffed;
  border: 2px dashed #5840cf;
  box-shadow: 0 3px 10px #25116029;
}
.target:not(:disabled):hover span {
  background: #edeaff;
}
.target.filled span,
.target:disabled span {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .ball {
    transition: none;
  }
}
</style>
