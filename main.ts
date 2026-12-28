// The Song on Repeat in Your Headphones the Longest — make.fun entry.
// Months of rewinding to one impossible note, retold in one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const LIMIT = 200;
const LINE =
  "'Take On Me' by a-ha, on repeat for months — I keep rewinding to that impossible high note in the chorus just to crack my voice trying to hit it in the car again.";

function assertEntry(line: string, limit: number): number {
  const count = [...line].length;
  if (count === 0) throw new Error("nothing to repeat: entry is empty");
  if (line.split(/\r?\n/).length !== 1) {
    throw new Error("entry must be exactly one line");
  }
  if (count > limit) {
    throw new Error(`entry is ${count} characters, over the ${limit} limit`);
  }
  return count;
}

const count = assertEntry(LINE, LIMIT);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`${count} characters (limit ${LIMIT})`);
