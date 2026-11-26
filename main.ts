import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I quit. The server said try again later, so I did 847 times, and later never came.";

// The competition only accepts a one-line resignation letter of at most 140
// characters, so refuse to write anything that breaks that limit instead of
// silently producing an entry the judges would reject.
if (line.length < 1 || line.length > 140) {
  console.error(`resignation line must be 1 to 140 characters, got ${line.length}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
