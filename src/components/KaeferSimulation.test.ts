import { expect, test } from "vite-plus/test";
import {
  chanceEaten,
  migrate,
  outcome,
  rng,
  run,
  share,
  start,
  step,
  stepTwo,
  type Settings,
} from "./KaeferSimulation.ts";

const heller: Settings = { boden: "hell", voegel: true, auffaellig: 30, getarnt: 10 };

test("the same seed gives the same run, another seed another one", () => {
  expect(run(100, 50, heller, 10, 7)).toEqual(run(100, 50, heller, 10, 7));
  expect(run(100, 50, heller, 10, 7)).not.toEqual(run(100, 50, heller, 10, 8));
  const random = rng(3);
  for (let i = 0; i < 100; i++) expect(random()).toBeLessThan(1);
});

test("the start has the size and the share asked for", () => {
  expect(start(100, 50)).toEqual({ dunkel: 50, hell: 50 });
  expect(share(start(80, 25))).toBe(25);
  expect(share({ dunkel: 0, hell: 0 })).toBe(0);
});

test("birds eat the colour that stands out on the ground", () => {
  expect(chanceEaten("dunkel", heller)).toBe(30);
  expect(chanceEaten("hell", heller)).toBe(10);
  expect(chanceEaten("dunkel", { ...heller, boden: "dunkel" })).toBe(10);
  expect(chanceEaten("hell", { ...heller, voegel: false })).toBe(0);
});

test("a generation keeps the size of the population", () => {
  const random = rng(1);
  const next = step({ dunkel: 60, hell: 40 }, heller, random);
  expect(next.dunkel + next.hell).toBe(100);
});

test("on a light ground the dark share falls over many seeds, on a dark ground it rises", () => {
  for (let seed = 1; seed <= 40; seed++) {
    const onLight = run(100, 50, heller, 15, seed);
    const onDark = run(100, 50, { ...heller, boden: "dunkel" }, 15, seed);
    expect(outcome(50, onLight[15]!)).toBe("sinkt");
    expect(outcome(50, onDark[15]!)).toBe("steigt");
  }
});

test("without birds the share only wanders by chance, and an empty population stays empty", () => {
  const free = run(100, 50, { ...heller, voegel: false }, 10, 5);
  expect(free).toHaveLength(11);
  expect(step({ dunkel: 0, hell: 0 }, heller, rng(1))).toEqual({ dunkel: 0, hell: 0 });
});

test("a river with different ground on each side pulls the shares apart, a crossing of beetles holds them together", () => {
  const west: Settings = { boden: "hell", voegel: true, auffaellig: 30, getarnt: 10 };
  const east: Settings = { ...west, boden: "dunkel" };
  let apart = 0;
  let together = 0;
  for (let seed = 1; seed <= 40; seed++) {
    for (const [rate, count] of [
      [0, "apart"],
      [30, "together"],
    ] as const) {
      const random = rng(seed);
      let w = start(50, 50);
      let e = start(50, 50);
      for (let g = 0; g < 15; g++) [w, e] = stepTwo(w, e, west, east, rate, random);
      const gap = share(e) - share(w);
      if (count === "apart") apart += gap;
      else together += gap;
    }
  }
  expect(apart / 40).toBeGreaterThan(together / 40 + 15);
});

test("beetles that cross the river keep the sizes of both sides", () => {
  const [a, b] = migrate({ dunkel: 30, hell: 20 }, { dunkel: 5, hell: 45 }, 20, rng(4));
  expect(a.dunkel + a.hell).toBe(50);
  expect(b.dunkel + b.hell).toBe(50);
  expect(a.dunkel + b.dunkel).toBe(35);
});
