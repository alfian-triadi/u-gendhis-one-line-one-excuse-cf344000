import { mkdirSync, writeFileSync } from "node:fs";

// Gate (RULES.txt): /output/entry.txt must hold exactly one line of
// UTF-8 text, 1-200 characters, not only whitespace. This sentence is
// 131 characters, so it passes the gate as written.
const sentence =
  "We delayed launch again because the tutorial failed its own tutorial, and it refuses to let players past level one until it passes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
