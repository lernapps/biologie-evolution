// Logic of the beetle simulation: a population of beetles in two colours on a background, a bird eats the beetles
// that stand out, the survivors have the offspring of the next generation. Pure and seeded, so a run is the same
// on the server and in the browser. Own work, CC BY-SA 4.0, Oliver Jägle.

export type Population = { dunkel: number; hell: number };
export type Boden = "hell" | "dunkel";

export type Settings = {
  /** The colour of the ground the beetles live on. */
  boden: Boden;
  /** Whether birds hunt. Without them no colour is eaten more often. */
  voegel: boolean;
  /** The chance that a beetle that stands out is eaten, in percent. */
  auffaellig: number;
  /** The chance that a beetle that blends in is eaten, in percent. */
  getarnt: number;
};

/** A seeded random number generator (mulberry32) that returns numbers from 0 up to but not including 1. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The population at the start: the share of dark beetles in percent out of a total of size. */
export function start(size: number, anteilDunkel: number): Population {
  const dunkel = Math.round((size * anteilDunkel) / 100);
  return { dunkel, hell: size - dunkel };
}

/** The share of dark beetles in percent, rounded. 0 for an empty population. */
export function share(pop: Population): number {
  const n = pop.dunkel + pop.hell;
  return n === 0 ? 0 : Math.round((pop.dunkel / n) * 100);
}

/** The chance in percent that a beetle of this colour is eaten on this ground. */
export function chanceEaten(colour: "dunkel" | "hell", s: Settings): number {
  if (!s.voegel) return 0;
  const standsOut = (colour === "dunkel") === (s.boden === "hell");
  return standsOut ? s.auffaellig : s.getarnt;
}

/** One generation: the birds eat, the survivors have offspring until the population has its size again. */
export function step(pop: Population, s: Settings, random: () => number): Population {
  const size = pop.dunkel + pop.hell;
  let dunkel = 0;
  let hell = 0;
  for (let i = 0; i < pop.dunkel; i++) if (random() * 100 >= chanceEaten("dunkel", s)) dunkel++;
  for (let i = 0; i < pop.hell; i++) if (random() * 100 >= chanceEaten("hell", s)) hell++;
  const survivors = dunkel + hell;
  if (survivors === 0) return { dunkel: 0, hell: 0 };
  // each place of the next generation is taken by an offspring of a random survivor
  let nextDunkel = 0;
  for (let i = 0; i < size; i++) if (random() * survivors < dunkel) nextDunkel++;
  return { dunkel: nextDunkel, hell: size - nextDunkel };
}

/** The shares of dark beetles in percent after each generation, from generation 0 up to `generations`. */
export function run(size: number, anteilDunkel: number, s: Settings, generations: number, seed: number): number[] {
  const random = rng(seed);
  let pop = start(size, anteilDunkel);
  const shares = [share(pop)];
  for (let g = 0; g < generations; g++) {
    pop = step(pop, s, random);
    shares.push(share(pop));
  }
  return shares;
}

/** The guess of a learner about the dark beetles: their share goes down, stays or goes up. */
export type Guess = "sinkt" | "bleibt" | "steigt";

/** What a run did to the share of dark beetles: a change of up to 5 points counts as staying. */
export function outcome(from: number, to: number): Guess {
  if (to - from > 5) return "steigt";
  if (from - to > 5) return "sinkt";
  return "bleibt";
}

/** Some beetles of each population cross the river: `rate` percent of each side change sides, chosen at random. */
export function migrate(a: Population, b: Population, rate: number, random: () => number): [Population, Population] {
  const move = (from: Population, count: number): Population => {
    let dunkel = 0;
    let hell = 0;
    const size = from.dunkel + from.hell;
    for (let i = 0; i < count; i++) {
      if (random() * (size - i) < from.dunkel - dunkel) dunkel++;
      else hell++;
    }
    return { dunkel, hell };
  };
  const nA = Math.round(((a.dunkel + a.hell) * rate) / 100);
  const nB = Math.round(((b.dunkel + b.hell) * rate) / 100);
  const outA = move(a, nA);
  const outB = move(b, nB);
  return [
    { dunkel: a.dunkel - outA.dunkel + outB.dunkel, hell: a.hell - outA.hell + outB.hell },
    { dunkel: b.dunkel - outB.dunkel + outA.dunkel, hell: b.hell - outB.hell + outA.hell },
  ];
}

/** One generation on both sides of a river: each side has its own ground, then `rate` percent cross over. */
export function stepTwo(
  west: Population,
  east: Population,
  settingsWest: Settings,
  settingsEast: Settings,
  rate: number,
  random: () => number,
): [Population, Population] {
  const w = step(west, settingsWest, random);
  const e = step(east, settingsEast, random);
  return rate > 0 ? migrate(w, e, rate, random) : [w, e];
}
