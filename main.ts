// SPDX-License-Identifier: MIT
// "Your Session Has Expired: The One-Line Version That Hurts"
// Writes exactly one line (max 199 chars) to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Session expired: 20 minutes of typing, gone — but don't worry, we saved the one field you left blank.";

// Gate: exactly one non-empty line, 1–199 characters. Fail hard otherwise,
// so a bad edit can never silently produce an invalid entry.
function validate(line: string): void {
  if (line.length === 0) throw new Error("entry line is empty");
  if (line.length > 199)
    throw new Error(`entry line is ${line.length} chars, max is 199`);
  if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
  if (line.trim() !== line)
    throw new Error("entry must not have leading/trailing whitespace");
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
