import { expect, test } from "vite-plus/test";
import {
  about,
  check,
  classify,
  describe,
  generate,
  mistakes,
  params,
  reason,
  show,
  solution,
  template,
  wrong,
  type Props,
} from "./StammbaumBauen.ts";

const props: Props = {
  merkmale: [
    { name: "Wirbelsäule", stelle: 0, traeger: [0, 1, 2, 3, 4] },
    { name: "Lungen", stelle: 1, traeger: [1, 2, 3, 4] },
    { name: "Amnion", stelle: 2, traeger: [2, 3, 4] },
    { name: "Haare", stelle: 3, traeger: [2] },
    { name: "Federn", stelle: 4, traeger: [4] },
  ],
  frage: "Wo entstand {merkmal}?",
  zuFrueh: "zu früh {merkmal}",
  zuSpaet: "zu spät {merkmal}",
  falscherAst: "falscher Ast {merkmal}",
};

test("the right place passes and the next place fails, for every seed", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(reason(task, solution(task), props)).toBeUndefined();
  }
});

test("each feature is placed where exactly the groups that have it lie below", () => {
  for (const m of props.merkmale) expect(classify(m.stelle, m.traeger)).toBeUndefined();
  expect(classify(0, [1, 2, 3, 4])).toBe("zuFrueh");
  expect(classify(3, [2, 3, 4])).toBe("zuSpaet");
  expect(classify(4, [2])).toBe("falscherAst");
});

test("the sixth place leads to the reptiles and birds only", () => {
  expect(classify(5, [3, 4])).toBeUndefined();
  expect(classify(5, [4])).toBe("zuFrueh");
  expect(classify(5, [2])).toBe("falscherAst");
});

test("typical mistakes fail with their own message and are told apart", () => {
  const task = generate(3, props);
  const answers = mistakes(task, props);
  expect(answers).toEqual([0, 3, undefined]);
  for (const a of answers) if (a !== undefined) expect(check(task, a)).toBe(false);
  expect(reason(task, 1, props)).toBe("zu früh Amnion");
  expect(reason(task, 3, props)).toBe("zu spät Amnion");
  expect(reason(generate(5, props), 3, props)).toBe("falscher Ast Federn");
});

test("describe, template, params and show give the task and answers as text", () => {
  const task = generate(2, props);
  expect(describe(task, props, "de").solution).toBe("Stelle 2");
  expect(template(props, "de")).toBe("Wo entstand {merkmal}?");
  expect(params(task, props, "de")).toEqual({ merkmal: "Lungen" });
  expect(show(0)).toBe("Stelle 1");
  expect(about.mistakes).toHaveLength(3);
});
