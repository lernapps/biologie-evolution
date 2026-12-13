import { expect, test } from "vite-plus/test";
import { rng, share, start, stepTwo, type Settings } from "./KaeferSimulation.ts";

// TrennungSimulation.vue runs two banks of beetles with the logic of KaeferSimulation.ts: each bank has its own ground.
const west: Settings = { boden: "hell", voegel: true, auffaellig: 30, getarnt: 10 };
const east: Settings = { ...west, boden: "dunkel" };

test("with a river and no crossing the two banks drift apart, as the page says", () => {
  let wins = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const random = rng(seed);
    let w = start(50, 50);
    let e = start(50, 50);
    for (let g = 0; g < 15; g++) [w, e] = stepTwo(w, e, west, east, 0, random);
    if (share(e) > share(w)) wins++;
  }
  expect(wins).toBeGreaterThanOrEqual(34);
});

test("both banks keep their size in every generation, also with the bridge", () => {
  const random = rng(9);
  let w = start(50, 50);
  let e = start(50, 50);
  for (let g = 0; g < 15; g++) {
    [w, e] = stepTwo(w, e, west, east, 20, random);
    expect(w.dunkel + w.hell).toBe(50);
    expect(e.dunkel + e.hell).toBe(50);
  }
});
