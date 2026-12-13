<script setup lang="ts">
// A population of beetles in two colours on a ground. Birds eat the colour that stands out; the learner guesses first
// what happens to the dark beetles, then runs generation after generation and reads the shares in a bar per
// generation and in a list. The logic is in KaeferSimulation.ts. Own work, CC BY-SA 4.0, Oliver Jägle.
import { computed, ref } from "vue";
import { outcome, rng, share, start, step, type Guess, type Population } from "./KaeferSimulation.ts";

const props = defineProps<{
  /** The colour of the ground: light or dark. */
  boden: "hell" | "dunkel";
  /** Whether birds hunt the beetles. */
  voegel: boolean;
  /** The share of dark beetles at the start, in percent. */
  anteilDunkel: number;
  /** The number of beetles. */
  groesse: number;
  /** The sizes of the population a learner can choose, or none. */
  groessen?: number[];
  /** How many generations at most the learner can run. */
  maxGenerationen: number;
  /** What the drawing shows, for screen readers. */
  alt: string;
  /** The texts of the controls and of the result. */
  texte: {
    frage: string;
    sinkt: string;
    bleibt: string;
    steigt: string;
    weiter: string;
    zehn: string;
    neu: string;
    generation: string;
    anteil: string;
    zuerstVermuten: string;
    ergebnis: string;
    vermutungRichtig: string;
    vermutungFalsch: string;
    dunkel: string;
    hell: string;
    zaehler: string;
    bedingungen: string;
    groesseFrage?: string;
    groesseOption?: string;
    bodenHell: string;
    bodenDunkel: string;
    voegel: string;
    legende: string;
    regel: string;
    ende: string;
  };
}>();

const seed = ref(1);
const groesseWahl = ref(props.groesse);
const guess = ref<Guess | "">("");
const random = ref(rng(seed.value));
const pop = ref<Population>(start(groesseWahl.value, props.anteilDunkel));
const history = ref<number[]>([share(pop.value)]);
const generation = computed(() => history.value.length - 1);
const bodenWahl = ref<"hell" | "dunkel">(props.boden);
const voegelWahl = ref(props.voegel);
const settings = computed(() => ({
  boden: bodenWahl.value,
  voegel: voegelWahl.value,
  auffaellig: 30,
  getarnt: 10,
}));
const canRun = computed(() => guess.value !== "" && generation.value < props.maxGenerationen);

function advance(n: number): void {
  for (let i = 0; i < n && generation.value < props.maxGenerationen; i++) {
    pop.value = step(pop.value, settings.value, random.value);
    history.value = [...history.value, share(pop.value)];
  }
}

function again(): void {
  guess.value = "";
  seed.value += 1;
  random.value = rng(seed.value);
  pop.value = start(groesseWahl.value, props.anteilDunkel);
  history.value = [share(pop.value)];
}

// a changed condition starts a new run, and the learner guesses again
function changed(): void {
  again();
}

function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

// the beetles of the current generation in a fixed mixed order, so that the colours do not sit in blocks
const beetles = computed(() => {
  const list = [
    ...Array.from({ length: pop.value.dunkel }, () => "dunkel" as const),
    ...Array.from({ length: pop.value.hell }, () => "hell" as const),
  ];
  const mix = rng(seed.value * 1009 + generation.value);
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(mix() * (i + 1));
    [list[i], list[j]] = [list[j]!, list[i]!];
  }
  return list;
});
const finished = computed(() => generation.value >= 10);
const result = computed(() => {
  if (!finished.value || guess.value === "") return "";
  const actual = outcome(history.value[0] ?? 0, history.value[generation.value] ?? 0);
  const head = fill(props.texte.ergebnis, { von: history.value[0] ?? 0, bis: history.value[generation.value] ?? 0 });
  const tail = actual === guess.value ? props.texte.vermutungRichtig : props.texte.vermutungFalsch;
  return `${head} ${tail}`;
});
</script>

<template>
  <div class="kaefer-sim">
    <fieldset class="kaefer-guess">
      <legend>{{ texte.bedingungen }}</legend>
      <label>
        <input v-model="bodenWahl" type="radio" name="kaefer-boden" value="hell" @change="changed" />
        {{ texte.bodenHell }}
      </label>
      <label>
        <input v-model="bodenWahl" type="radio" name="kaefer-boden" value="dunkel" @change="changed" />
        {{ texte.bodenDunkel }}
      </label>
      <label>
        <input v-model="voegelWahl" type="checkbox" @change="changed" />
        {{ texte.voegel }}
      </label>
      <template v-if="groessen && groessen.length > 1">
        <p class="kaefer-rowname">{{ texte.groesseFrage }}</p>
        <label v-for="n in groessen" :key="n">
          <input v-model="groesseWahl" type="radio" name="kaefer-groesse" :value="n" @change="changed" />
          {{ fill(texte.groesseOption ?? "{n}", { n }) }}
        </label>
      </template>
    </fieldset>
    <fieldset class="kaefer-guess">
      <legend>{{ texte.frage }}</legend>
      <label v-for="option in ['sinkt', 'bleibt', 'steigt'] as const" :key="option">
        <input v-model="guess" type="radio" name="kaefer-guess" :value="option" :disabled="generation > 0" />
        {{ texte[option] }}
      </label>
    </fieldset>
    <svg class="kaefer-ground" viewBox="0 0 300 300" role="img" :aria-label="alt">
      <rect width="300" height="300" :class="bodenWahl === 'hell' ? 'ground-light' : 'ground-dark'" />
      <g v-for="(beetle, i) in beetles" :key="i">
        <ellipse
          :cx="15 + (i % 10) * 30"
          :cy="15 + Math.floor(i / 10) * 30"
          rx="9"
          ry="12"
          :class="beetle === 'dunkel' ? 'beetle-dark' : 'beetle-light'"
        />
        <circle
          v-if="beetle === 'hell'"
          :cx="15 + (i % 10) * 30"
          :cy="15 + Math.floor(i / 10) * 30"
          r="2.5"
          class="beetle-dot"
        />
      </g>
    </svg>
    <p class="kaefer-count" aria-live="polite">
      {{ fill(texte.zaehler, { generation, dunkel: pop.dunkel, hell: pop.hell }) }}
    </p>
    <div class="kaefer-controls">
      <button type="button" :disabled="!canRun" @click="advance(1)">{{ texte.weiter }}</button>
      <button type="button" :disabled="!canRun" @click="advance(10)">{{ texte.zehn }}</button>
      <button type="button" @click="again">{{ texte.neu }}</button>
    </div>
    <p v-if="guess === ''" class="kaefer-hint">{{ texte.zuerstVermuten }}</p>
    <p v-if="generation >= maxGenerationen" class="kaefer-hint">{{ texte.ende }}</p>
    <p class="kaefer-hint">{{ texte.legende }}</p>
    <p class="kaefer-hint">{{ texte.regel }}</p>
    <ol class="kaefer-history" :aria-label="texte.anteil">
      <li v-for="(percent, g) in history" :key="g">
        <span class="kaefer-label">{{ fill(texte.generation, { g }) }}</span>
        <span class="kaefer-bar"><span class="kaefer-bar-dark" :style="{ width: percent + '%' }"></span></span>
        <span class="kaefer-percent">{{ percent }} %</span>
      </li>
    </ol>
    <p v-if="result" class="kaefer-result" aria-live="polite">{{ result }}</p>
  </div>
</template>

<style scoped>
.kaefer-sim {
  display: grid;
  gap: 0.75rem;
}
.kaefer-guess {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  display: grid;
  gap: 0.25rem;
}
.kaefer-guess label {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 44px;
}
.kaefer-ground {
  width: 100%;
  max-width: 24rem;
  border: 1px solid var(--page-border);
}
.ground-light {
  fill: #e4d6a8;
}
.ground-dark {
  fill: #4b3f2f;
}
.beetle-dark {
  fill: #1c150f;
  stroke: #000;
  stroke-width: 1.5;
}
.beetle-light {
  fill: #f2e6bc;
  stroke: #6a5a2a;
  stroke-width: 1.5;
}
.beetle-dot {
  fill: #6a5a2a;
}
.kaefer-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.kaefer-controls button {
  min-height: 44px;
}
.kaefer-history {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.25rem;
}
.kaefer-history li {
  display: grid;
  grid-template-columns: 8rem 1fr 3rem;
  gap: 0.5rem;
  align-items: center;
}
.kaefer-bar {
  display: block;
  height: 0.9rem;
  border: 1px solid var(--page-border);
  background: #f2e6bc;
}
.kaefer-bar-dark {
  display: block;
  height: 100%;
  background: #1c150f;
}
.kaefer-percent {
  text-align: right;
}
.kaefer-rowname {
  margin: 0.5rem 0 0;
  color: var(--page-muted);
}
.kaefer-hint {
  color: var(--page-muted);
}
</style>
