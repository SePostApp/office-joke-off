import { mkdirSync, writeFileSync } from "node:fs";

// Office Joke-Off entry: one sentence, 144 chars (gate: 1-199).
// Setup (suggestion box) pays off in a self-referential turn: the only
// suggestion ever implemented was to abolish the box itself.
const JOKE =
  "Our office has a suggestion box; last month someone suggested we get rid of the suggestion box, and it was the only suggestion ever implemented.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
