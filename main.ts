import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "replaceable";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

for (const item of readdirSync(outDir)) {
  rmSync(join(outDir, item), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), WORD + "\n", "utf8");
