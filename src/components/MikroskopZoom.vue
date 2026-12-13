<script setup lang="ts">
// A virtual microscope for onion skin cells: the learner chooses an objective and turns the fine focus. The picture
// is drawn from the logic in MikroskopZoom.ts (no image files), blurred by the focus setting. A size bar at the
// edge shows the size level (centimetres, millimetres, micrometres) of what the field of view shows.
// Not an exercise: it emits no answer. The page has its own questions.
import { computed, ref, useId } from "vue";
import {
  blurPx,
  cells,
  direction,
  fieldWidthUm,
  fill,
  isSharp,
  lengthText,
  magnification,
  scaleBarUm,
  startedTooStrong,
} from "./MikroskopZoom.ts";

const props = defineProps<{
  /** The eyepiece magnification, for example 10. */
  eyepiece: number;
  /** The objectives, weakest first, for example [4, 10, 40]. */
  objectives: number[];
  /** The label of the objective buttons. */
  objectiveLabel: string;
  /** The label of the focus slider. */
  focusLabel: string;
  /** The magnification, with {n}. */
  magnificationText: string;
  /** The width of the field of view, with {w}. */
  fieldText: string;
  /** The scale bar, with {l}. */
  scaleText: string;
  /** The message when the picture is sharp. */
  sharpText: string;
  /** The message when the picture is blurred and the slider is too far left. */
  tooLowText: string;
  /** The message when the picture is blurred and the slider is too far right. */
  tooHighText: string;
  /** The message when the learner started with a strong objective. */
  ruleText: string;
  /** The names of the size levels in the order centimetres, millimetres, micrometres. */
  unitNames: string[];
  /** The name of the size bar for screen readers, with {unit} for the level shown. */
  barLabel: string;
  /** What the picture shows, for screen readers. */
  pictureLabel: string;
}>();

const id = useId();
const objective = ref(props.objectives[0] ?? 4);
const focus = ref(15);
const history = ref<{ objective: number; sharp: boolean }[]>([]);

const blur = computed(() => blurPx(focus.value, objective.value));
// the blur is relative to the size of a cell, so small cells stay recognisable while out of focus
const blurUnits = computed(() => blur.value * Math.min(1, (view.value[0]?.h ?? 10) / 10));
const sharp = computed(() => isSharp(focus.value, objective.value));
const view = computed(() => cells(objective.value));
const widthUm = computed(() => fieldWidthUm(objective.value));
const barUm = computed(() => scaleBarUm(objective.value));
const barUnits = computed(() => (barUm.value / widthUm.value) * 200);
// the size level of the field: centimetres from 1 cm, millimetres from 1 mm, else micrometres
const level = computed(() => (widthUm.value >= 10000 ? 0 : widthUm.value >= 1000 ? 1 : 2));
const unit = computed(() => props.unitNames[level.value] ?? "");
const tooStrong = computed(() => startedTooStrong(history.value, props.objectives[0] ?? 4));
const colours = ["#B85400", "#1F6FB2", "#7A3E9D"];
const clipId = `clip-${id}`;

function choose(value: number): void {
  if (history.value.length === 0) history.value.push({ objective: value, sharp: sharp.value });
  objective.value = value;
}
function onFocus(): void {
  if (history.value.length === 0) history.value.push({ objective: objective.value, sharp: false });
}
</script>

<template>
  <div class="mikroskop-zoom">
    <div class="mz-bar" role="img" :aria-label="fill(barLabel, { unit })">
      <span
        v-for="(name, i) in unitNames"
        :key="i"
        :class="{ 'mz-active': i === level }"
        :style="{ '--mz-colour': colours[i] }"
        :aria-hidden="true"
      >
        <span v-if="i === level" class="mz-pointer">▲ </span>{{ name }}
      </span>
    </div>
    <svg viewBox="0 0 200 200" class="mz-view" role="img" :aria-label="pictureLabel">
      <defs>
        <clipPath :id="clipId"><circle cx="100" cy="100" r="98" /></clipPath>
        <filter :id="`blur-${id}`"><feGaussianBlur :stdDeviation="blurUnits" /></filter>
      </defs>
      <circle cx="100" cy="100" r="100" fill="#1b1b1b" />
      <g :clip-path="`url(#${clipId})`">
        <rect width="200" height="200" fill="#FBF6E0" />
        <g :filter="blur > 0 ? `url(#blur-${id})` : undefined">
          <g v-for="(c, i) in view" :key="i">
            <rect
              :x="c.x"
              :y="c.y"
              :width="c.w"
              :height="c.h"
              fill="#FFF8E1"
              stroke="#8A6D3B"
              :stroke-width="Math.max(0.25, c.h / 30)"
              rx="0.8"
            />
            <ellipse :cx="c.nx" :cy="c.ny" :rx="c.nr" :ry="c.nr * 0.8" fill="#B24E8A" />
          </g>
        </g>
        <rect x="14" y="178" :width="barUnits" height="3" fill="#1b1b1b" />
        <rect x="14" y="175" width="1" height="9" fill="#1b1b1b" />
        <rect :x="14 + barUnits" y="175" width="1" height="9" fill="#1b1b1b" />
      </g>
    </svg>
    <p class="mz-scale">{{ fill(scaleText, { l: lengthText(barUm) }) }}</p>
    <div class="mz-controls">
      <div role="group" :aria-labelledby="`${id}-obj`">
        <span :id="`${id}-obj`">{{ objectiveLabel }}</span>
        <div class="mz-buttons">
          <button v-for="o in objectives" :key="o" type="button" :aria-pressed="o === objective" @click="choose(o)">
            {{ o }}×
          </button>
        </div>
      </div>
      <label :for="`${id}-focus`">{{ focusLabel }}</label>
      <input :id="`${id}-focus`" v-model.number="focus" type="range" min="0" max="100" @input="onFocus" />
    </div>
    <p class="mz-info" aria-live="polite">
      {{ fill(magnificationText, { n: magnification(eyepiece, objective) }) }}
      · {{ fill(fieldText, { w: lengthText(Math.round(widthUm)) }) }}
    </p>
    <p class="mz-status" aria-live="polite">
      {{ sharp ? sharpText : direction(focus, objective) === "low" ? tooLowText : tooHighText }}
    </p>
    <p v-if="tooStrong" class="mz-rule">{{ ruleText }}</p>
  </div>
</template>

<style scoped>
.mikroskop-zoom {
  display: grid;
  gap: 0.5rem;
  max-width: 24rem;
}
.mz-bar {
  display: flex;
  gap: 0.25rem;
}
.mz-bar > span {
  flex: 1;
  padding: 0.25rem 0.5rem;
  border: 2px dashed var(--mz-colour);
  color: var(--page-text);
  text-align: center;
  font-size: 0.9rem;
  opacity: 0.6;
}
.mz-bar > span.mz-active {
  border: 2px solid var(--mz-colour);
  background: var(--mz-colour);
  color: #fff;
  font-weight: 700;
  opacity: 1;
}
.mz-view {
  width: 100%;
  max-width: 20rem;
  height: auto;
  justify-self: center;
}
.mz-scale,
.mz-info,
.mz-status,
.mz-rule {
  margin: 0;
}
.mz-controls {
  display: grid;
  gap: 0.5rem;
}
.mz-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.25rem;
}
.mz-buttons button {
  min-height: 44px;
  min-width: 44px;
  border: 2px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
}
.mz-buttons button[aria-pressed="true"] {
  border-color: var(--page-accent);
  background: var(--page-accent);
  color: var(--page-on-accent);
  font-weight: 700;
}
input[type="range"] {
  width: 100%;
  min-height: 44px;
}
.mz-rule {
  color: var(--page-wrong);
}
</style>
