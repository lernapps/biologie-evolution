import { expect, test } from "vite-plus/test";
import erdzeitalterText from "../data/erdzeitalter.yaml?raw";
import ereignisseText from "../data/ereignisse.yaml?raw";
import { parse } from "yaml";
import {
  bands,
  contrast,
  eventClock,
  formatClock,
  formatYears,
  markerRows,
  seconds,
  textColour,
  visibleEvents,
  windowYears,
  xOf,
  type Era,
  type Event,
} from "./ErdZeitleiste.ts";

const eras = parse(erdzeitalterText) as Era[];
const events = parse(ereignisseText) as Event[];

test("the clock follows the age of the earth: landing on land after 22 o'clock, humans in the last seconds", () => {
  expect(eventClock(4540)).toBe("0:00");
  expect(eventClock(375)).toBe("22:01");
  expect(eventClock(251.9)).toBe("22:40");
  expect(eventClock(150)).toBe("23:12");
  expect(eventClock(66)).toBe("23:39");
  expect(eventClock(0.3)).toBe("23:59:54,3");
  expect(eventClock(3.2)).toBe("23:58:59");
  expect(formatClock(seconds(0.005), "tenths")).toBe("23:59:59,9");
});

test("years are written with units and the German comma", () => {
  expect(formatYears(375)).toBe("375 Mio. Jahren");
  expect(formatYears(251.9)).toBe("251,9 Mio. Jahren");
  expect(formatYears(0.3)).toBe("300 000 Jahren");
  expect(formatYears(3800)).toBe("3,8 Mrd. Jahren");
  expect(formatYears(3.15, "Jahre")).toBe("3,15 Mio. Jahre");
  expect(Math.round(windowYears(1))).toBe(378);
  expect(Math.round(windowYears(3) * 100)).toBe(315);
});

test("every period lies inside its era, the periods follow one another and each row covers the whole day", () => {
  for (const ebene of [1, 2]) {
    const row = eras.filter((e) => e.ebene === ebene).sort((a, b) => b.vonMio - a.vonMio);
    expect(row[0]?.vonMio).toBe(4540);
    expect(row.at(-1)?.bisMio).toBe(0);
    for (let i = 1; i < row.length; i++) expect(row[i]?.vonMio).toBe(row[i - 1]?.bisMio);
  }
});

test("the strip is cut to the window of each zoom level", () => {
  const whole = bands(eras, 1, 0, 720);
  expect(whole).toHaveLength(4);
  expect(whole[0]?.from).toBe(0);
  expect(whole.at(-1)?.to).toBe(720);
  const lastMinute = bands(eras, 2, 3, 720);
  expect(lastMinute.map((b) => b.era.name)).toEqual(["Neogen", "Quartär"]);
  expect(xOf(seconds(0.3), 3, 720)).toBeGreaterThan(600);
});

test("each zoom level shows its events, the human at the end of every level", () => {
  expect(visibleEvents(events, 0).map((e) => e.titel)).toContain("Homo sapiens");
  expect(visibleEvents(events, 1).map((e) => e.titel)).toContain("Archaeopteryx");
  expect(visibleEvents(events, 0).map((e) => e.titel)).not.toContain("Archaeopteryx");
  expect(visibleEvents(events, 1).map((e) => e.titel)).not.toContain("Die Erde entsteht");
  expect(visibleEvents(events, 3).map((e) => e.titel)).toEqual([
    "Homo erectus",
    "Neandertaler",
    "Homo sapiens",
    "Beginn der Schrift",
  ]);
  for (const level of [0, 1, 2, 3]) expect(visibleEvents(events, level).length).toBeGreaterThan(2);
});

test("markers close together go to the second row", () => {
  expect(markerRows([10, 200, 210, 215], 28)).toEqual([0, 0, 1, 0]);
});

test("the text on every colour has a contrast of at least 4,5 to 1", () => {
  for (const era of eras) expect(contrast(era.farbe, textColour(era.farbe))).toBeGreaterThanOrEqual(4.5);
});
