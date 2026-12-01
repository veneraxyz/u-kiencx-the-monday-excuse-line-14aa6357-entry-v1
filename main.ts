import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const line = "I can't work this Monday — I dreamed in JSON all weekend, burned my entire token budget, and my context window needs today to forget Friday's standup.";
writeFileSync(join(dir, "entry.txt"), line + "\n");
