// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
// Entry: a single-sentence museum wall card, deadpan, explaining the rice cooker.
// Tournament winner 13/15 of 10 candidates: beat 1 sets the 14-hour warm hold,
// beat 2 is the scorch marks, the archaeologists reading neglect as evidence.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Item 87: the Rice Cooker, a lidded pot that kept cooked rice at serving temperature for 14 hours and was never once switched off in the average household, according to the scorch marks on its base.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
console.log(`wrote ${PLACARD.length} chars to ${join(outDir, "entry.txt")}`);
