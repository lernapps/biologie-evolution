// Logic of the timeline of the earth's history as one day of 24 hours: the earth starts at 0:00, today is 24:00.
// Pure functions for the clock, the positions in the strip and the colours. Own work, CC BY-SA 4.0, Oliver Jägle.

/** The age of the earth in millions of years (4,54 billion years). */
export const ERDE_MIO = 4540;
/** Seconds of the day. */
export const DAY = 86400;
/** The start of each zoom level in seconds of the day: the whole day, the last 2 hours, 10 minutes, 1 minute. */
export const WINDOW_START = [0, DAY - 7200, DAY - 600, DAY - 60];

export type Era = { name: string; ebene: number; vonMio: number; bisMio: number; farbe: string };
export type Event = { titel: string; vorMio: number; ab: number; text: string };
export type Band = { era: Era; from: number; to: number };

/** The second of the day for a time in millions of years before today. */
export function seconds(vorMio: number): number {
  return ((ERDE_MIO - vorMio) / ERDE_MIO) * DAY;
}

function two(n: number): string {
  return String(n).padStart(2, "0");
}

/** The clock time of a second of the day: h:mm, h:mm:ss or h:mm:ss,d with decimals of a second. */
export function formatClock(sec: number, mode: "minutes" | "seconds" | "tenths"): string {
  if (mode === "minutes") {
    const total = Math.round(sec / 60);
    return `${Math.floor(total / 60)}:${two(total % 60)}`;
  }
  if (mode === "seconds") {
    const total = Math.round(sec);
    return `${Math.floor(total / 3600)}:${two(Math.floor((total % 3600) / 60))}:${two(total % 60)}`;
  }
  const tenths = Math.round(sec * 10);
  const whole = Math.floor(tenths / 10);
  return `${Math.floor(whole / 3600)}:${two(Math.floor((whole % 3600) / 60))}:${two(whole % 60)},${tenths % 10}`;
}

/** The clock time of an event: minutes far from midnight, seconds in the last 10 minutes, tenths in the last minute. */
export function eventClock(vorMio: number): string {
  const sec = seconds(vorMio);
  const rest = DAY - sec;
  if (rest >= 600) return formatClock(sec, "minutes");
  return formatClock(sec, rest >= 60 ? "seconds" : "tenths");
}

/** A number of millions of years as text: "375 Mio. Jahren" or "300 000 Jahren" (dative, "vor ..."), with the German decimal comma. */
export function formatYears(vorMio: number, noun: "Jahren" | "Jahre" = "Jahren"): string {
  if (vorMio >= 1000) return `${(vorMio / 1000).toString().replace(".", ",")} Mrd. ${noun}`;
  if (vorMio >= 1) return `${String(Math.round(vorMio * 100) / 100).replace(".", ",")} Mio. ${noun}`;
  const years = Math.round(vorMio * 1_000_000);
  return `${String(years).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ${noun}`;
}

/** The length of the window of a zoom level in millions of years. */
export function windowYears(level: number): number {
  const start = WINDOW_START[level] ?? 0;
  return ((DAY - start) / DAY) * ERDE_MIO;
}

/** The position of a second of the day in a strip of the given width for a zoom level. */
export function xOf(sec: number, level: number, width: number): number {
  const start = WINDOW_START[level] ?? 0;
  return ((sec - start) / (DAY - start)) * width;
}

/** The bands of one row (ebene) that lie in the window of the zoom level, cut to the window. */
export function bands(eras: Era[], ebene: number, level: number, width: number): Band[] {
  const result: Band[] = [];
  for (const era of eras) {
    if (era.ebene !== ebene) continue;
    const from = Math.max(0, xOf(seconds(era.vonMio), level, width));
    const to = Math.min(width, xOf(seconds(era.bisMio), level, width));
    if (to > from) result.push({ era, from, to });
  }
  return result;
}

/** The events shown at a zoom level: those that come in at this level or earlier and lie in its window. */
export function visibleEvents(events: Event[], level: number): Event[] {
  const start = WINDOW_START[level] ?? 0;
  return events.filter((e) => e.ab <= level && seconds(e.vorMio) >= start).sort((a, b) => b.vorMio - a.vorMio);
}

/** Which of three rows a marker sits in, so that markers close together do not cover one another. */
export function markerRows(xs: number[], gap: number): number[] {
  const rows: number[] = [];
  const last = [-Infinity, -Infinity, -Infinity];
  for (const x of xs) {
    const free = last.findIndex((l) => x - l >= gap);
    const row = free >= 0 ? free : last.indexOf(Math.min(...last));
    last[row] = x;
    rows.push(row);
  }
  return rows;
}

function channel(value: number): number {
  const v = value / 255;
  return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const n = Number.parseInt(hex.slice(1), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

/** The contrast ratio of two colours as #rrggbb, from 1 to 21. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

/** Black or white text, whichever has more contrast on the colour. */
export function textColour(background: string): "#000000" | "#ffffff" {
  return contrast(background, "#000000") >= contrast(background, "#ffffff") ? "#000000" : "#ffffff";
}
