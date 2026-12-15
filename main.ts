import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

function buildEntry(): string {
  return "Sorry I'm late—I found twenty dollars in my winter coat and took a brief retirement.";
}

function validateEntry(text: string): string {
  const normalized = text.trim();
  const charCount = [...normalized].length;
  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`Entry length ${charCount} outside 1..${MAX_CHARS} characters`);
  }
  if (/[\r\n]/.test(normalized)) {
    throw new Error("Entry must be a single line");
  }
  return normalized;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const entry = validateEntry(buildEntry());
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
}

main();
