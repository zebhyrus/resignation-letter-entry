import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I quit. The server said try again later, so I did 847 times, and later never came.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
