import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "★★★★☆ He talks and laughs with tiny people trapped in his glowing rectangle. I bark every day to free them. He never thanks me. He does save me the pizza crust, so I am keeping him.";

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
