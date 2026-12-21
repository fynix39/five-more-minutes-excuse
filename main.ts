// One-line excuse for hitting snooze: a sleepy person bargaining
// with their phone alarm — five more minutes now, a charge tonight
// before the battery drops to 4% and the begging reverses.
// Writes the line to entry.txt in the output directory.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Please, five more minutes — tonight I'll charge you before you hit 4% and start begging me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
chmodSync(entryPath, 0o644);
