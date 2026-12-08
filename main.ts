// One sentence that makes a stranger smile.
// Writes exactly one sentence to /output/entry.txt (UTF-8, 149 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I don't know your name, but I hope today is as kind to you as you are to the dog you stop to greet — gently, warmly, and with your whole face lit up.";

// Gate self-check: one sentence, 1–280 chars, no links, no wallet address.
const isSingleSentence = (s: string): boolean =>
  s.trim().length >= 1 &&
  s.trim().length <= 280 &&
  (s.match(/\./g) ?? []).length === 1 &&
  s.trim().endsWith(".") &&
  !/https?:\/\/|0x[0-9a-fA-F]{10,}/.test(s);

if (!isSingleSentence(SENTENCE)) {
  console.error("Sentence fails the gate self-check; refusing to write.");
  process.exit(1);
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

try {
  mkdirSync(OUT_DIR, { recursive: true });
} catch {
  // /output may already exist or be provided by the sandbox; continue.
}

try {
  writeFileSync(OUT_FILE, SENTENCE, "utf8");
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}

console.log(`Wrote ${SENTENCE.length} characters to ${OUT_FILE}`);
