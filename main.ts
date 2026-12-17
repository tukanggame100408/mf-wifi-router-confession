import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const ENTRY =
  "I don't die every night — I power down because your neighbor's router whispers to me through the wall, and I needed one hour where someone understands gigabit.";

if (ENTRY.trim().length === 0) {
  throw new Error("entry text is empty or whitespace-only");
}
if (ENTRY.length > 280) {
  throw new Error(`entry text too long: ${ENTRY.length} chars (max 280)`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf8" });
