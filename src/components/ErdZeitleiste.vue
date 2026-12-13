<script setup lang="ts">
// The history of the earth as a strip of one day of 24 hours: two rows of bands (eras and periods) in the colours of the
// international stratigraphic chart, numbered markers for events, a list of the same events below, and four zoom levels
// from the whole day to the last minute. The logic is in ErdZeitleiste.ts. Own work, CC BY-SA 4.0, Oliver Jägle.
import { computed, ref } from "vue";
import {
  bands,
  eventClock,
  formatClock,
  formatYears,
  markerRows,
  seconds,
  textColour,
  visibleEvents,
  windowYears,
  xOf,
  DAY,
  WINDOW_START,
} from "./ErdZeitleiste.ts";

const props = defineProps<{
  /** The bands: name, row (1 eras, 2 periods), start and end in millions of years before today, colour. */
  zeitalter: { name: string; ebene: number; vonMio: number; bisMio: number; farbe: string }[];
  /** The events: title, time in millions of years before today, first zoom level, short text. */
  ereignisse: { titel: string; vorMio: number; ab: number; text: string }[];
  /** What the drawing shows, for screen readers. */
  alt: string;
  /** The texts of the controls and the lists. */
  texte: {
    zoom: string;
    stufen: string[];
    zeile1: string;
    zeile2: string;
    ereignisse: string;
    uhr: string;
    vor: string;
    waehlen: string;
    zeitabschnitte: string;
    ausschnitt: string;
    nummern: string;
    bis: string;
    heute: string;
  };
}>();

const level = ref(0);
const selected = ref(-1);
const W = 720;

const rows = computed(() => [bands(props.zeitalter, 1, level.value, W), bands(props.zeitalter, 2, level.value, W)]);
const events = computed(() => visibleEvents(props.ereignisse, level.value));
const marks = computed(() => {
  const xs = events.value.map((e) => Math.min(W - 19, Math.max(19, xOf(seconds(e.vorMio), level.value, W))));
  const r = markerRows(xs, 30);
  return events.value.map((_, i) => ({ x: xs[i] ?? 0, row: r[i] ?? 0 }));
});
const ticks = computed(() => {
  const start = WINDOW_START[level.value] ?? 0;
  const mode = level.value >= 2 ? "seconds" : "minutes";
  return [0, 1, 2, 3, 4].map((i) => {
    const sec = start + ((DAY - start) * i) / 4;
    return { x: (i * W) / 4, label: formatClock(sec, mode) };
  });
});

function choose(i: number): void {
  level.value = i;
  selected.value = -1;
}
function range(von: number, bis: number): string {
  return fill(props.texte.bis, {
    von: formatYears(von, "Jahre").replace(/ Jahre$/, ""),
    bis: bis === 0 ? props.texte.heute : formatYears(bis, "Jahre"),
  });
}
function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}
</script>

<template>
  <div class="zeitleiste">
    <div class="zeit-zoom" role="group" :aria-label="texte.zoom">
      <button v-for="(name, i) in texte.stufen" :key="i" type="button" :aria-pressed="level === i" @click="choose(i)">
        {{ name }}
      </button>
    </div>
    <svg class="zeit-strip" :viewBox="`0 0 ${W} 205`" role="img" :aria-label="alt">
      <g v-for="(row, r) in rows" :key="r">
        <g v-for="band in row" :key="band.era.name">
          <rect
            :x="band.from"
            :y="4 + r * 44"
            :width="band.to - band.from"
            height="40"
            :fill="band.era.farbe"
            stroke="#ffffff"
            stroke-width="1"
          />
          <text
            v-if="band.to - band.from > 120"
            :x="(band.from + band.to) / 2"
            :y="31 + r * 44"
            text-anchor="middle"
            font-size="24"
            :fill="textColour(band.era.farbe)"
          >
            {{ band.era.name }}
          </text>
        </g>
      </g>
      <g v-for="(tick, i) in ticks" :key="i">
        <line :x1="tick.x" :x2="tick.x" y1="92" y2="100" class="zeit-tick" />
        <text
          :x="tick.x"
          y="120"
          :text-anchor="i === 0 ? 'start' : i === 4 ? 'end' : 'middle'"
          font-size="22"
          class="zeit-label"
        >
          {{ tick.label }}
        </text>
      </g>
      <g v-for="(e, i) in events" :key="e.titel" class="zeit-click" @click="selected = selected === i ? -1 : i">
        <circle
          :cx="marks[i]?.x"
          :cy="148 + (marks[i]?.row ?? 0) * 36"
          :r="selected === i ? 19 : 17"
          class="zeit-marker"
          :class="{ 'zeit-marker-on': selected === i }"
        />
        <text
          :x="marks[i]?.x"
          :y="156 + (marks[i]?.row ?? 0) * 36"
          text-anchor="middle"
          font-size="23"
          class="zeit-marker-text"
        >
          {{ i + 1 }}
        </text>
      </g>
    </svg>
    <p class="zeit-hint">{{ fill(texte.ausschnitt, { zeit: formatYears(windowYears(level), "Jahre") }) }}</p>
    <p class="zeit-h">
      <strong>{{ texte.zeitabschnitte }}</strong>
    </p>
    <div v-for="(row, r) in rows" :key="r">
      <p class="zeit-rowname">{{ r === 0 ? texte.zeile1 : texte.zeile2 }}</p>
      <ul class="zeit-legend">
        <li v-for="band in row" :key="band.era.name">
          <span class="zeit-swatch" :style="{ background: band.era.farbe }"></span>
          <strong>{{ band.era.name }}</strong>
          <span class="zeit-when">{{ range(band.era.vonMio, band.era.bisMio) }}</span>
        </li>
      </ul>
    </div>
    <p class="zeit-h">
      <strong>{{ texte.ereignisse }}</strong>
    </p>
    <ol class="zeit-events">
      <li v-for="(e, i) in events" :key="e.titel">
        <button type="button" :aria-expanded="selected === i" @click="selected = selected === i ? -1 : i">
          <span class="zeit-num">{{ i + 1 }}</span>
          <span>
            <strong>{{ e.titel }}</strong>
            <span class="zeit-when">
              {{ fill(texte.uhr, { uhr: eventClock(e.vorMio) }) }} ·
              {{ fill(texte.vor, { zeit: formatYears(e.vorMio) }) }}
            </span>
          </span>
        </button>
        <p v-if="selected === i" class="zeit-text">{{ e.text }}</p>
      </li>
    </ol>
    <p class="zeit-hint">{{ texte.waehlen }} {{ texte.nummern }}</p>
  </div>
</template>

<style scoped>
.zeitleiste {
  display: grid;
  gap: 0.75rem;
}
.zeit-zoom {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.zeit-zoom button {
  min-height: 44px;
}
.zeit-zoom button[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
}
.zeit-strip {
  width: 100%;
  border: 1px solid var(--page-border);
  background: var(--page-surface);
}
.zeit-tick {
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.zeit-label {
  fill: var(--page-text);
}
.zeit-marker {
  fill: var(--page-accent);
  stroke: var(--page-background);
  stroke-width: 2;
}
.zeit-marker-on {
  stroke: var(--page-text);
}
.zeit-marker-text {
  fill: var(--page-on-accent);
  font-weight: 700;
}
.zeit-click {
  cursor: pointer;
}
.zeit-rowname {
  margin: 0 0 0.25rem;
  color: var(--page-muted);
}
.zeit-h {
  margin: 0;
  font-size: 1rem;
}
.zeit-legend {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
}
.zeit-swatch {
  display: inline-block;
  width: 1rem;
  height: 1rem;
  border: 1px solid var(--page-text);
  vertical-align: -0.15rem;
}
.zeit-events {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.25rem;
}
.zeit-events button {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  width: 100%;
  min-height: 44px;
  text-align: left;
}
.zeit-num {
  flex: none;
  min-width: 1.5rem;
  font-weight: 700;
}
.zeit-when {
  display: block;
  color: var(--page-muted);
}
.zeit-text {
  margin: 0.25rem 0 0.5rem 2rem;
}
.zeit-hint {
  color: var(--page-muted);
  margin: 0;
}
</style>
