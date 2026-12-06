import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "We delayed launch again because the tutorial failed its own tutorial, and it refuses to let players past level one until it passes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
