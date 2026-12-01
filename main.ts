// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
// Entry: a single-sentence museum wall card, deadpan, explaining the electric kettle.
// Maximize cycle 1: the rice cooker line (13/15) had a flat second beat, both beats
// about duration, and "average household" as filler. Tournament winner 14/15:
// beat 1 is a precise boil (1 litre, 2 minutes 40 seconds), beat 2 reverses it
// (switched on 14 times a day by a household that drank no tea).
// Maximize cycle 2: nothing beat 14/15, but the winner was tightened at the same
// score by cutting the redundant "and owned no teapot" clause, 150 chars, fewer
// bytes win exact ties.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Item 23: the Electric Kettle, a jug that boiled one litre in 2 minutes 40 seconds and was switched on 14 times a day by a household that drank no tea.";

if (PLACARD.length < 1 || PLACARD.length > 280 || PLACARD.trim() !== PLACARD) {
  throw new Error(`placard out of gate: ${PLACARD.length} chars`);
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
console.log(`wrote ${PLACARD.length} chars to ${join(outDir, "entry.txt")}`);
