import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const title = "The Song on Repeat in Your Headphones the Longest";
const limit = 200;
const expectedChars = 162;
const expectedWords = 34;
const craftNote = "Not a grand statement about the song, just the repeatable moment: rewinding to the impossible high note and cracking your voice on it in the car, again.";

// The Song on Repeat in Your Headphones the Longest — one line, limit 200 characters.
// Not a grand statement about the song, just the repeatable moment: rewinding to the impossible high note and cracking your voice on it in the car, again.
const line = "'Take On Me' by a-ha, on repeat for months — I keep rewinding to that impossible high note in the chorus just to crack my voice trying to hit it in the car again.";
if (line.length > limit) throw new Error(title + " line too long: " + line.length + "/" + limit);
if (line.length !== expectedChars) throw new Error("expected exactly " + expectedChars + " chars, got " + line.length);
if (line.split(" ").length !== expectedWords || !line.includes("in the car again") || craftNote.length === 0) throw new Error("word count or closing beat drifted");
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars)`);
