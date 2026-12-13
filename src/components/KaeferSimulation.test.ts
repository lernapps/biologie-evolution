import { expect, test } from "vite-plus/test";
import { chanceEaten, outcome, rng, run, share, start, step, type Settings } from "./KaeferSimulation.ts";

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
