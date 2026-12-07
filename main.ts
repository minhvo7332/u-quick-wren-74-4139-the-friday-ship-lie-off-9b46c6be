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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
