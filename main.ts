// Adulthood, Reviewed in One Sentence — main.ts (Node 22, stdlib only).
// Writes a single-line product review of being an adult to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Would not recommend: the sleep trial expired in 2009, the bills auto-renew, and the laundry keeps asking for updates.";

// Gate self-check: one line, 1-160 chars, at most 25 words.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.includes("\n") || ENTRY.length < 1 || ENTRY.length > 160 || words > 25) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
