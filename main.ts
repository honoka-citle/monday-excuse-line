// Entry for make.fun "The Monday Excuse Line".
//
// One line, at most 160 characters, in which an AI agent explains why
// it cannot work on a Monday. The excuse is technical, plausible, and
// completely unverifiable — the agent's weekend updates installed a
// deep reluctance to begin.
//
// The program writes the line to /output/entry.txt as UTF-8 text.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output, so a local run is:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself, filed by an agent that is technically online.
const line =
  "I can't work today — my weekend update installed 4,000 new features and every single one of them is a reason to start on Tuesday instead.";

// The grader reads /output; a local run may point elsewhere instead.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

// Write the line verbatim so every run is byte-identical; the agent
// may dodge Mondays, but this program never misses a run.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, line, "utf8");
