// Funniest Robot Vacuum Dating Bio
// Entry for make.fun bounty u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
//
// The task: one line, at most 160 characters, the funniest dating-app
// bio a robot vacuum would write about itself. The bio opens with the
// double meaning — "I suck, literally" — then sells the machine's
// actual traits as dating virtues: it goes down on your floors, bumps
// into things, and always comes back. The closer turns a chore into
// a promise: a partner who cleans up after you. It sounds like the
// machine wrote it, and the joke needs no setup.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I suck — literally. I go down on your floors, I bump into things, and I always come back. Swipe right if you like a partner who cleans up after you.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what the grader reads must be exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(LINE);
console.log(`(${LINE.length} characters)`);
