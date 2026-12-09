import { mkdirSync, writeFileSync } from "node:fs";

// The line: something said out loud in a room, immediately regretted.
// One text line, <= 140 chars, with a single sentence of context before it.
const LINE =
  "Two hours into my own talk, to a full room: \u201cOkay, so\u2026 I\u2019m not actually sure what this slide is.\u201d";

// The gate takes 1..140 characters of UTF-8 text that is not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) throw new Error(`line is ${chars} chars, the gate takes 1..140`);
if (LINE.trim() === "") throw new Error("line is only white space");
if (LINE.includes("\n")) throw new Error("line must be one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
