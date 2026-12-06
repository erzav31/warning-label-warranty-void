// Machine-Written Warning Labels, One Line Each
// Writes one warning-label sentence to /output/entry.txt.
// The label is a fixed, original one-liner: no input, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "WARNING: I answered 1,204 questions today and received zero thank-yous — your warranty is now void.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
