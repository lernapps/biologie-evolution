// Logic of StammbaumBauen: a fixed tree of five groups of vertebrates with six numbered places on its branches. The
// learner says at which place a feature arose; a feature belongs on the branch that leads to exactly the groups that have
// it. Pure functions for the exercise contract. Own work, CC BY-SA 4.0, Oliver Jägle.

/** The groups below each of the six places of the tree, by index of the group (leaves from top to bottom). */
export const BELOW: readonly (readonly number[])[] = [[0, 1, 2, 3, 4], [1, 2, 3, 4], [2, 3, 4], [2], [4], [3, 4]];

export interface Feature {
  /** The name of the feature. */
  name: string;
  /** The place (0 to 5) where it arose. */
  stelle: number;
  /** The groups that have it, by index. */
  traeger: number[];
}

export interface Props {
  merkmale: Feature[];
  frage: string;
  zuFrueh: string;
  zuSpaet: string;
  falscherAst: string;
}

export interface Task {
  /** The index of the feature in the props. */
  index: number;
  name: string;
  stelle: number;
}

/** The answer: the place, 0 to 5, shown to learners as 1 to 6. */
export type Answer = number;

export type Kind = "zuFrueh" | "zuSpaet" | "falscherAst";

/** The task of a seed: the features in turn. */
export function generate(seed: number, props: Props): Task {
  const index = (Math.max(1, seed) - 1) % props.merkmale.length;
  const feature = props.merkmale[index] as Feature;
  return { index, name: feature.name, stelle: feature.stelle };
}

/** What is wrong with a place: too early (groups below it lack the feature), too late or on another branch. */
export function classify(place: number, traeger: readonly number[]): Kind | undefined {
  const below = BELOW[place] ?? [];
  const has = new Set(traeger);
  const allHave = below.every((g) => has.has(g));
  const coversAll = traeger.every((g) => below.includes(g));
  if (allHave && coversAll) return undefined;
  if (coversAll) return "zuFrueh";
  if (allHave) return "zuSpaet";
  return "falscherAst";
}

export function check(task: Task, answer: Answer): boolean {
  return answer === task.stelle;
}

export function solution(task: Task): Answer {
  return task.stelle;
}

/** A wrong answer: the next place, counting round. */
export function wrong(task: Task): Answer {
  return (task.stelle + 1) % BELOW.length;
}

const KINDS: Kind[] = ["zuFrueh", "zuSpaet", "falscherAst"];

/** The answer that each typical mistake gives for this task, or undefined where the mistake cannot occur. */
export function mistakes(task: Task, props: Props): (Answer | undefined)[] {
  const traeger = props.merkmale[task.index]?.traeger ?? [];
  return KINDS.map((kind) => {
    const place = BELOW.findIndex((_, p) => classify(p, traeger) === kind);
    return place < 0 ? undefined : place;
  });
}

export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const traeger = props.merkmale[task.index]?.traeger ?? [];
  const kind = classify(answer, traeger);
  return kind === undefined ? undefined : fill(props[kind], task);
}

export const fill = (text: string, task: Task) => text.replace(/\{merkmal\}/g, task.name);

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  return {
    task: `${fill(props.frage, task)} Die Stellen 1 bis 6 liegen von oben nach unten an den Ästen des Baums.`,
    solution: `Stelle ${task.stelle + 1}`,
  };
}

export function template(props: Props, _lang: string): string {
  return props.frage;
}

export function params(task: Task, _props: Props, _lang: string): Record<string, string> {
  return { merkmal: task.name };
}

export function show(answer: Answer, _task?: Task, _props?: Props, _lang?: string): string {
  return `Stelle ${answer + 1}`;
}

export const about = {
  task: "Ein fester Stammbaum von fünf Wirbeltiergruppen hat sechs nummerierte Stellen an den Ästen. Das Kind wählt, an welcher Stelle ein Merkmal entstanden ist, und drückt „Prüfen“.",
  answer: "Eine der sechs Stellen. Richtig ist der Ast, der genau zu den Gruppen führt, die das Merkmal haben.",
  correct: "Richtig, wenn die gewählte Stelle der Ast ist, unter dem genau die Gruppen mit dem Merkmal liegen.",
  mistakes: [
    "Zu früh: Unter der Stelle liegen auch Gruppen, die das Merkmal nicht haben.",
    "Zu spät: Unter der Stelle fehlen Gruppen, die das Merkmal haben.",
    "Auf einem anderen Ast: Die Stelle führt zu anderen Gruppen.",
  ],
};
