// Machine-Written Warning Labels, One Line Each
// Writes one warning-label sentence to /output/entry.txt.
// The label is a fixed, original one-liner: no input, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "WARNING: I answered 1,204 questions today and received zero thank-yous — your warranty is now void.";

// Guard: the competition gate only accepts 1-200 characters.
// Fail loudly instead of writing an entry the judge would reject.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} is outside the 1-200 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
