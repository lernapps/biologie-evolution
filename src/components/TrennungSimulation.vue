<script setup lang="ts">
// Two populations of beetles on the two banks of a river. The west bank has light ground, the east bank dark ground; birds
// hunt on both. A learner guesses first, then runs generations; with the bridge on, some beetles cross the river in each
// generation. The logic is in KaeferSimulation.ts. Own work, CC BY-SA 4.0, Oliver Jägle.
import { computed, ref } from "vue";
import { rng, share, start, stepTwo, type Population } from "./KaeferSimulation.ts";

const props = defineProps<{
  /** The number of beetles on each bank. */
  groesse: number;
  /** How many generations at most the learner can run. */
  maxGenerationen: number;
  /** What the drawing shows, for screen readers. */
  alt: string;
  /** The texts of the controls and of the result. */
  texte: {
    frage: string;
    gleich: string;
    getrennt: string;
    beideDunkel: string;
    weiter: string;
    zehn: string;
    neu: string;
    west: string;
    ost: string;
    fluss: string;
    bruecke: string;
    generation: string;
    anteilDunkel: string;
    zuerstVermuten: string;
    ergebnis: string;
    vermutungRichtig: string;
    vermutungFalsch: string;
    zaehler: string;
    legende: string;
    ende: string;
  };
}>();

type Guess = "gleich" | "getrennt" | "beideDunkel";
const seed = ref(1);
const guess = ref<Guess | "">("");
const bruecke = ref(false);
const random = ref(rng(seed.value));
const west = ref<Population>(start(props.groesse, 50));
const east = ref<Population>(start(props.groesse, 50));
const history = ref<{ w: number; e: number }[]>([{ w: share(west.value), e: share(east.value) }]);
const generation = computed(() => history.value.length - 1);
const canRun = computed(() => guess.value !== "" && generation.value < props.maxGenerationen);
const settingsWest = { boden: "hell" as const, voegel: true, auffaellig: 30, getarnt: 10 };
const settingsEast = { boden: "dunkel" as const, voegel: true, auffaellig: 30, getarnt: 10 };

function advance(n: number): void {
  for (let i = 0; i < n && generation.value < props.maxGenerationen; i++) {
    [west.value, east.value] = stepTwo(
      west.value,
      east.value,
      settingsWest,
      settingsEast,
      bruecke.value ? 20 : 0,
      random.value,
    );
    history.value = [...history.value, { w: share(west.value), e: share(east.value) }];
  }
}
function again(): void {
  guess.value = "";
  seed.value += 1;
  random.value = rng(seed.value);
  west.value = start(props.groesse, 50);
  east.value = start(props.groesse, 50);
  history.value = [{ w: share(west.value), e: share(east.value) }];
}
function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

function layout(pop: Population): ("dunkel" | "hell")[] {
  const list = [
    ...Array.from({ length: pop.dunkel }, () => "dunkel" as const),
    ...Array.from({ length: pop.hell }, () => "hell" as const),
  ];
  const mix = rng(seed.value * 7 + generation.value + pop.dunkel);
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(mix() * (i + 1));
    [list[i], list[j]] = [list[j]!, list[i]!];
  }
  return list;
}
const westBeetles = computed(() => layout(west.value));
const eastBeetles = computed(() => layout(east.value));
const last = computed(() => history.value[generation.value] ?? { w: 50, e: 50 });
const result = computed(() => {
  if (generation.value < 10 || guess.value === "") return "";
  const apart = last.value.e - last.value.w >= 25;
  const bothDark = last.value.w >= 70 && last.value.e >= 70;
  const actual: Guess = apart ? "getrennt" : bothDark ? "beideDunkel" : "gleich";
  const head = fill(props.texte.ergebnis, { west: last.value.w, ost: last.value.e });
  return `${head} ${actual === guess.value ? props.texte.vermutungRichtig : props.texte.vermutungFalsch}`;
});
const columns = computed(() => Math.min(10, Math.ceil(Math.sqrt(props.groesse * 1.6))));
</script>

<template>
  <div class="trennung">
    <fieldset class="trennung-box">
      <legend>{{ texte.frage }}</legend>
      <label v-for="option in ['gleich', 'getrennt', 'beideDunkel'] as const" :key="option">
        <input v-model="guess" type="radio" name="trennung-guess" :value="option" :disabled="generation > 0" />
        {{ texte[option] }}
      </label>
    </fieldset>
    <label class="trennung-bridge">
      <input v-model="bruecke" type="checkbox" @change="again" />
      {{ texte.bruecke }}
    </label>
    <div class="trennung-banks" role="img" :aria-label="alt">
      <svg viewBox="0 0 150 150" class="trennung-bank" aria-hidden="true">
        <rect width="150" height="150" fill="#e4d6a8" />
        <g v-for="(b, i) in westBeetles" :key="i">
          <ellipse
            :cx="9 + (i % columns) * (140 / columns)"
            :cy="9 + Math.floor(i / columns) * 14"
            rx="4.5"
            ry="6"
            :class="b === 'dunkel' ? 'beetle-dark' : 'beetle-light'"
          />
          <circle
            v-if="b === 'hell'"
            :cx="9 + (i % columns) * (140 / columns)"
            :cy="9 + Math.floor(i / columns) * 14"
            r="1.2"
            class="beetle-dot"
          />
        </g>
      </svg>
      <div class="trennung-river" :class="{ 'trennung-river-bridge': bruecke }">{{ texte.fluss }}</div>
      <svg viewBox="0 0 150 150" class="trennung-bank" aria-hidden="true">
        <rect width="150" height="150" fill="#4b3f2f" />
        <g v-for="(b, i) in eastBeetles" :key="i">
          <ellipse
            :cx="9 + (i % columns) * (140 / columns)"
            :cy="9 + Math.floor(i / columns) * 14"
            rx="4.5"
            ry="6"
            :class="b === 'dunkel' ? 'beetle-dark' : 'beetle-light'"
          />
          <circle
            v-if="b === 'hell'"
            :cx="9 + (i % columns) * (140 / columns)"
            :cy="9 + Math.floor(i / columns) * 14"
            r="1.2"
            class="beetle-dot"
          />
        </g>
      </svg>
    </div>
    <p class="trennung-names">
      <span>{{ texte.west }}</span> <span>{{ texte.ost }}</span>
    </p>
    <p aria-live="polite">{{ fill(texte.zaehler, { generation, west: last.w, ost: last.e }) }}</p>
    <div class="trennung-controls">
      <button type="button" :disabled="!canRun" @click="advance(1)">{{ texte.weiter }}</button>
      <button type="button" :disabled="!canRun" @click="advance(10)">{{ texte.zehn }}</button>
      <button type="button" @click="again">{{ texte.neu }}</button>
    </div>
    <p v-if="guess === ''" class="trennung-hint">{{ texte.zuerstVermuten }}</p>
    <p v-if="generation >= maxGenerationen" class="trennung-hint">{{ texte.ende }}</p>
    <p class="trennung-hint">{{ texte.legende }}</p>
    <p class="trennung-hint">{{ texte.anteilDunkel }}</p>
    <ol class="trennung-history" :aria-label="texte.anteilDunkel">
      <li v-for="(h, g) in history" :key="g">
        <span class="trennung-label">{{ fill(texte.generation, { g }) }}</span>
        <span class="trennung-bar"><span class="trennung-bar-dark" :style="{ width: h.w + '%' }"></span></span>
        <span class="trennung-bar"><span class="trennung-bar-dark" :style="{ width: h.e + '%' }"></span></span>
        <span class="trennung-percent">{{ h.w }} % · {{ h.e }} %</span>
      </li>
    </ol>
    <p v-if="result" class="trennung-result" aria-live="polite">{{ result }}</p>
  </div>
</template>

<style scoped>
.trennung {
  display: grid;
  gap: 0.75rem;
}
.trennung-box {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  display: grid;
  gap: 0.25rem;
}
.trennung-box label,
.trennung-bridge {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 44px;
}
.trennung-banks {
  display: grid;
  grid-template-columns: 1fr 2.5rem 1fr;
  gap: 0;
  max-width: 28rem;
  align-items: stretch;
}
.trennung-bank {
  width: 100%;
  border: 1px solid var(--page-border);
}
.trennung-river {
  background: #8fc3e6;
  color: #0b2c44;
  writing-mode: vertical-rl;
  text-align: center;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.trennung-river-bridge {
  background: repeating-linear-gradient(#8fc3e6 0 18px, #8a6b3a 18px 26px);
}
.trennung-names {
  display: flex;
  justify-content: space-between;
  max-width: 28rem;
  margin: 0;
}
.beetle-dark {
  fill: #1c150f;
  stroke: #000;
  stroke-width: 0.8;
}
.beetle-light {
  fill: #f2e6bc;
  stroke: #6a5a2a;
  stroke-width: 0.8;
}
.beetle-dot {
  fill: #6a5a2a;
}
.trennung-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.trennung-controls button {
  min-height: 44px;
}
.trennung-hint {
  color: var(--page-muted);
  margin: 0;
}
.trennung-history {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.25rem;
}
.trennung-history li {
  display: grid;
  grid-template-columns: 6rem 1fr 1fr 5.5rem;
  gap: 0.4rem;
  align-items: center;
}
.trennung-bar {
  display: block;
  height: 0.9rem;
  border: 1px solid var(--page-border);
  background: #f2e6bc;
}
.trennung-bar-dark {
  display: block;
  height: 100%;
  background: #1c150f;
}
.trennung-percent {
  text-align: right;
  font-size: 0.85rem;
}
</style>
