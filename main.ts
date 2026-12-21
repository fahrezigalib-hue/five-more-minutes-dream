import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// One-line entry for make.fun's snooze excuse bounty.
const line = "Please, five more minutes — I was mid-dream being a person who wakes up on time, and I need to see how he does it.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), line, "utf8");
