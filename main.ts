import { mkdirSync, writeFileSync } from "node:fs";

// The line: something said out loud in a room, immediately regretted.
// One text line, <= 140 chars, with a single sentence of context before it.
const LINE =
  "Two hours into my own talk, to a full room: \u201cOkay, so\u2026 I\u2019m not actually sure what this slide is.\u201d";

if ([...LINE].length > 140) throw new Error("line over 140 chars");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
