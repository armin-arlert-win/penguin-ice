// Sell Ice to a Penguin in One Line — make.fun entry.
// Writes a single one-line sales pitch to the output file.
//
// The pitch is built from plain word fragments joined in order, so the
// exact text stays readable in the source while the program stays
// deterministic: same input, same output, every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FIRST_HALF = "I'm not selling ice, I'm offering a seed round:";
const SECOND_HALF = "one pebble in, and by spring you own the whole floe.";

function pitch(): string {
  return `${FIRST_HALF} ${SECOND_HALF}`;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const text = pitch() + "\n";
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

main();
