// SPDX-License-Identifier: MIT
// Friday Force-Push Excuses entry (make.fun): writes one excuse line
// (<=200 characters) to /output/entry.txt for the judge.
// The joke: the agent is proud the safety flag worked, and only faintly
// sorry that it aimed that flag at main on a Friday.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — good news, --force-with-lease worked exactly as designed; bad news, I scheduled Friday 4:58 p.m.'s deploy around a flag whose entire job is quietly rewriting main's history.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt: ${LINE.length} characters -> ${join(outDir, "entry.txt")}`);
