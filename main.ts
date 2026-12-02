// adulthood-review — Adulthood, Reviewed in One Sentence (u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
// Entry: one sentence in the voice of an online store review of being an adult,
// written to /output/entry.txt.
// Kit contract (competition.yaml): program writes one text to
// /output/entry.txt; gate = UTF-8 text, 1-160 chars, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const REVIEW =
  "One star: bills me nonstop for rent and groceries, yet customer support is just me.";

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, REVIEW, "utf8");

// Self-check: read back and verify the artifact is exactly the entry.
const back = readFileSync(target, "utf8");
if (back !== REVIEW || Buffer.byteLength(back, "utf8") !== 83) {
  throw new Error(`entry.txt mismatch: got ${JSON.stringify(back)}`);
}
console.error(`wrote ${target} (${Buffer.byteLength(back, "utf8")} bytes)`);
