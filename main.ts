// AI Stocks or Bitcoin: One Line, One Year Out — make.fun entry.
// Writes the one original line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bitcoin will outperform AI stocks over the next 12 months: AI has perfection priced in and a capex arms race to fund; Bitcoin has 21 million coins and no earnings call to miss.";

// Gate: UTF-8 text of 1..180 characters. Keep the trailing newline inside
// the budget too, name both sides, and stay a single line.
const length = [...line].length;
if (length < 1 || length + 1 > 180) {
  throw new Error(`entry line is ${length} characters, outside the gate`);
}
for (const required of ["Bitcoin", "AI stocks", "next 12 months"]) {
  if (!line.includes(required)) {
    throw new Error(`entry line is missing required element: ${required}`);
  }
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${length} characters)`);
