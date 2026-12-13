<script setup lang="ts">
// A fixed tree of five groups of vertebrates with five numbered places on its branches. The learner chooses at which
// place a feature arose. It is the input of a task (StammbaumBauen.ts): it emits the place with answer; the explainer
// draws "Prüfen" and gives the feedback. Own work, CC BY-SA 4.0, Oliver Jägle.
import { computed, ref } from "vue";
import { fill, generate } from "./StammbaumBauen.ts";

const props = defineProps<{
  /** The features: name, the place where it arose (0 to 5) and the groups that have it, by index. */
  merkmale: { name: string; stelle: number; traeger: number[] }[];
  /** The groups from top to bottom: the leaves of the tree. */
  gruppen: string[];
  /** The task, with {merkmal} for the feature. */
  frage: string;
  /** The message when the chosen place is too early, with {merkmal}. */
  zuFrueh: string;
  /** The message when the chosen place is too late, with {merkmal}. */
  zuSpaet: string;
  /** The message when the chosen place lies on another branch, with {merkmal}. */
  falscherAst: string;
  /** What the tree shows, for screen readers. */
  alt: string;
  /** The label of a place, with {n} for its number. */
  stelle: string;
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer the tree gives now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [number | undefined] }>();

const task = computed(() => generate(props.seed, props));
const chosen = ref<number | undefined>(undefined);

function choose(place: number): void {
  chosen.value = place;
  emit("answer", place);
}

// the places on the branches: the middle of each marked edge
const MARKS = [
  { x: 35, y: 67 },
  { x: 85, y: 105 },
  { x: 135, y: 140 },
  { x: 215, y: 110 },
  { x: 240, y: 190 },
  { x: 185, y: 170 },
];
const LEAVES = [30, 70, 110, 150, 190];
</script>

<template>
  <div class="stammbaum">
    <p>{{ fill(frage, task) }}</p>
    <svg viewBox="0 0 380 215" class="stammbaum-svg" role="img" :aria-label="alt">
      <g class="stammbaum-lines">
        <path
          d="M10 67 H60 M60 30 V105 M60 30 H270 M60 105 H110 M110 70 V140 M110 70 H270 M110 140 H160 M160 110 V170 M160 110 H270 M160 170 H210 M210 150 V190 M210 150 H270 M210 190 H270"
        />
      </g>
      <text
        v-for="(name, i) in gruppen"
        :key="name"
        x="278"
        :y="(LEAVES[i] ?? 0) + 5"
        font-size="15"
        class="stammbaum-name"
      >
        {{ name }}
      </text>
      <g v-for="(m, i) in MARKS" :key="i" class="stammbaum-mark" @click="choose(i)">
        <circle :cx="m.x" :cy="m.y" r="13" :class="{ 'stammbaum-on': chosen === i }" />
        <text :x="m.x" :y="m.y + 5" text-anchor="middle" font-size="15">{{ i + 1 }}</text>
      </g>
    </svg>
    <div class="stammbaum-choices" role="group" :aria-label="alt">
      <button
        v-for="(_, i) in MARKS"
        :key="i"
        type="button"
        :aria-pressed="chosen === i"
        :class="{ 'stammbaum-checked': checked && chosen === i }"
        @click="choose(i)"
      >
        {{ stelle.replace("{n}", String(i + 1)) }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.stammbaum {
  display: grid;
  gap: 0.75rem;
}
.stammbaum-svg {
  width: 100%;
  max-width: 28rem;
  border: 1px solid var(--page-border);
  background: var(--page-surface);
}
.stammbaum-lines path {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 3;
}
.stammbaum-name {
  fill: var(--page-text);
}
.stammbaum-mark {
  cursor: pointer;
}
.stammbaum-mark circle {
  fill: var(--page-accent);
  stroke: var(--page-background);
  stroke-width: 2;
}
.stammbaum-mark circle.stammbaum-on {
  stroke: var(--page-text);
  stroke-width: 4;
}
.stammbaum-mark text {
  fill: var(--page-on-accent);
  font-weight: 700;
}
.stammbaum-choices {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.stammbaum-choices button {
  min-height: 44px;
  min-width: 44px;
}
.stammbaum-choices button[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
}
</style>
