// The 5 A.M. Alarm Clock Text-Off entry.
// Writes one hardcoded, deterministic line to the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// It lands because the scolding comes from your own future self, turning snoozing into letting yourself down.
const entry =
  "Wake up. Your future self called; he said thanks for nothing and hung up before I could ask why.";

// Validate the brief before writing: one line, at most 140 characters,
// and ending with a period. Fail loudly rather than emit a bad entry.
if (entry.length > 140) {
  throw new Error(`Entry is ${entry.length} characters; limit is 140.`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (!entry.endsWith(".")) {
  throw new Error("Entry must end with a period.");
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
