import { mkdirSync, writeFileSync } from "node:fs";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "I was on time until the self-checkout accused me of stealing, so I bought it and left a five-star review for the machine that caught me.";

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 140) {
  throw new Error(`ENTRY_TEXT must be 1-140 characters, got ${ENTRY_TEXT.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");

const written = readFileSync(join(outputDir, "entry.txt"), "utf8");
if (written !== ENTRY_TEXT) {
  throw new Error("entry.txt does not match ENTRY_TEXT");
}
