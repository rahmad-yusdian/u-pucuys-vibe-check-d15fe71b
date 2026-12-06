// Vibe Check — make.fun bounty u-pucuys-vibe-check-d15fe71b
// One line naming the vibe this codebase gives off, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The vibe: a repo whose entire existence is a single sentence about itself,
// judged on that sentence by a comedy editor who has seen a thousand repos.
const ENTRY =
  "A single TypeScript file whose whole career is writing one sentence about itself, then holding its breath while a comedy editor decides whether the joke landed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
