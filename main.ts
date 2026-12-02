import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const LINE =
  "I've stopped dropping leaves as a cry for help. Now I'm dropping them as evidence.";

mkdirSync("/output", { recursive: true });

// Write atomically via a temp file in the same directory, then verify the
// written bytes match the line exactly before publishing it as entry.txt.
const tmpPath = "/output/.entry.txt.tmp";
writeFileSync(tmpPath, LINE, "utf8");
if (readFileSync(tmpPath, "utf8") !== LINE) {
  throw new Error("entry.txt verification failed: written bytes differ from the line");
}
renameSync(tmpPath, "/output/entry.txt");
