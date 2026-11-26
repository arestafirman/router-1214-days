// 1,214 Days Since the Vacuum — The Router Confesses
// A home Wi-Fi router writes its one-line excuse for dropping the
// connection at the climax of a movie, straight to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I waited 1,214 days since you unplugged me for the vacuum cleaner. Tonight, at the climax, I returned the favour.";

// The gate requires 1–200 UTF-8 characters, one line, not whitespace-only.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error(`entry failed the gate: ${ENTRY.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
