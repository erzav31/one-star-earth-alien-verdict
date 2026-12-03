// One-Star Earth: An Alien's Verdict — make.fun entry
// Writes one line (under 250 characters) to /output/entry.txt.
// The line: an alien tourist flies 14 light-years, gets charged for
// the water, the view and the air, and learns parking is extra.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "I flew 14 light-years for the famous blue oceans and got charged for the water, the view, and the air, then the locals told me the parking was extra — one star, would not abduct again.";

// The gate caps the review at 250 characters; one sentence, no newline.
const MAX_CHARS = 250;

function main(): void {
  // Gate: /output/entry.txt must be UTF-8 text of 1 to 250 characters,
  // not only white space, at most two sentences, no trailing newline.
  const line = REVIEW.trim();
  if (line.length < 1 || line.length > MAX_CHARS || line.includes("\n")) {
    throw new Error(`review must be one line of 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  console.log(`wrote ${line.length} characters to /output/entry.txt`);
}

main();
