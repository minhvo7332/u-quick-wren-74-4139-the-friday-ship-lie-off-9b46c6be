// The Friday Ship Lie-Off — v3
// Writes one line (<=140 chars) to /output/entry.txt:
// the most convincing lie a developer tells themselves right before
// shipping on a Friday. Deterministic, self-contained, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It's Friday, tests are green, rollback is one click — I'll ship at 5pm and let the CEO's 9am Saturday demo find the bug for me.";

// The gate: /output/entry.txt must be UTF-8 text of 1-140 characters,
// not only whitespace. Fail loudly instead of emitting an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry line violates the gate: ${LINE.length} chars`);
  process.exit(1);
}

// Write the entry line to the gate's output path. A tiny helper so the
// write step is one named, reviewable operation instead of inline fs calls.
function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

// Output contract (byte-exact, deterministic): the file must contain exactly
// LINE as UTF-8 with no trailing newline and no other bytes — 127 chars /
// 129 bytes, sha256 1156bd28ec2bb1fbef0fef39506912633f22f2e5e9ffb9bba1132b5c77333ed9.
// No timestamps, no randomness, no environment input: every run produces the
// same bytes, so the entry is reproducible from this source alone.
writeEntry(LINE);
