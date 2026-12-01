// solana-oneliner-r2 — make.fun one-liner entry.
// One line pitching the Solana network (not a coin or a price),
// at most 200 characters. Writes only to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry =
  "Solana is the internet running at the speed of thought: apps, payments and games settling in a blink, for anyone, anywhere.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
// Never writes inside the repo: the scoring sandbox mounts /bot read-only.
