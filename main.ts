// main.ts — "The Moon Finally Answers Back"
// u-mang-the-moon-finally-answers-back-781a7ec1
//
// The program writes exactly one line of text to /output/entry.txt:
// the Moon's reply, at last, to everyone who has ever stared up at it.
// The line is fixed. There is no randomness, no clock, no network and no
// input, so every run writes byte-identical output.
//
// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1 to 240
// characters and not only white space. The program checks that itself and
// exits non-zero rather than writing an invalid entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 240;

// The Moon's answer. Four billion years of wishes, howls and 3 a.m.
// promises, answered in one breath: a flat "no", then the kicker — the
// Moon has tides to run, so the howling can stop.
const MOON_LINE =
  "I heard every wish, every howl, every 3 a.m. promise. " +
  "After four billion years, my answer is no — and stop howling, " +
  "some of us have tides to run.";

function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const outPath = resolve(process.argv[2] ?? "/output/entry.txt");
  checkLine(MOON_LINE);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, MOON_LINE, "utf8");
  // Read the file back and confirm it holds exactly the validated line,
  // so a partial or altered write can never pass silently.
  const written = readFileSync(outPath, "utf8");
  if (written !== MOON_LINE) {
    throw new Error(`verification failed: ${outPath} does not match the entry`);
  }
  console.log(`wrote ${[...MOON_LINE].length} characters to ${outPath}`);
}

main();
