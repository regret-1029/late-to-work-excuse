import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final excuse (125/140 chars): a concrete morning scene (cat on the
// laptop, 8 a.m. standup) with the twist saved for the back half —
// the cat did not just cover the meeting, it got promoted to manager.
const LINE =
  "Sorry I'm late — my cat sat on my laptop, joined the 8 a.m. standup as me, and got promoted to my manager before I logged in.";

// Gate: entry.txt must be 1-140 characters, one line, no surrounding quotes.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`text out of spec: ${LINE.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
