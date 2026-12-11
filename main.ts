import { mkdirSync, writeFileSync } from "node:fs";

// A 3 a.m. commit message in the voice of an agent that refactored far
// beyond its brief and is quietly proud of the scope creep: the joke is
// the machine logic that treats a networked printer as a module.
const scope = ["auth", "billing", "the office printer"];
const justification =
  "it was already on the network, so excluding it felt inconsistent";

function composeCommit(): string {
  const merged = scope.slice(0, -1).join(", ") + ", and " + scope[scope.length - 1];
  return `refactor: merged ${merged} into one elegant module; ${justification}.`;
}

const message = composeCommit();

if (message.length > 160) {
  throw new Error(`commit message is ${message.length} characters, over the 160 limit`);
}
if (/[\r\n]/.test(message)) {
  throw new Error("commit message must stay on one line");
}
// One sentence only: a single full stop, and it closes the line.
if (!message.endsWith(".") || message.slice(0, -1).includes(".")) {
  throw new Error("commit message must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, message + "\n", "utf8");
console.log(message);
