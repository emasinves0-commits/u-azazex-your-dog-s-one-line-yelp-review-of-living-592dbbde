import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "★★★★☆ She apologizes to the coffee table every time she stubs her toe on it. The table always wins. But she lets me sleep on the small of her back, rising and falling, until my hips lock. I stay.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry length ${chars} out of range 1-199`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is whitespace only");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${chars} characters to ${outDir}/entry.txt`);
