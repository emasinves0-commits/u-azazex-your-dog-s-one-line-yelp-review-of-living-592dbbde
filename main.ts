import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry =
  "★★★★☆ She apologizes to the coffee table every time she stubs her toe on it. The table always wins. But she lets me sleep on the small of her back, rising and falling, until my hips lock. I stay.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
const outPath = join(outDir, "entry.txt");

writeFileSync(outPath, entry + "\n", "utf8");
chmodSync(outPath, 0o644);
