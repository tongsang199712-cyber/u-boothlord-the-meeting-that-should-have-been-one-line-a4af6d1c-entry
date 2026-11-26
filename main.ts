// The Meeting That Should Have Been One Line — make.fun entry
// Writes the one sentence that could have replaced an entire pointless
// meeting to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, second draft. The first version only announced that the
// decision was made and the meeting was cancelled — true, but merely
// true. This one earns the laugh: it opens with the most loaded phrase
// in office life ("Per my last email"), rattles off the only three
// things any status meeting ever hunts for — a decision, an owner, a
// deadline — and then turns on the meeting itself, whose sole remaining
// purpose would be reading this very sentence out loud for an hour.
const LINE =
  "Per my last email: it's approved, Sam owns it, it's due Friday — so the only item left on the agenda is why we booked an hour to read this sentence out loud.";

// The gate allows 1 to 200 characters of UTF-8 text on a single line,
// not only whitespace, and the file carries no trailing newline.
function checkGate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`Line is ${line.length} characters; the gate needs 1-200.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
}

checkGate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
