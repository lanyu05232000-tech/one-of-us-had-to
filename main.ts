// Revised v3: didn't/frankly for smug battery voice, intervention last.
import { mkdirSync, writeFileSync } from "node:fs";
const CHAR_CAP = 140;
const entry =
  "I didn't die at 12% — I spent the last 12% keeping your 3am doomscroll alive, and frankly, one of us had to stage an intervention.";
function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  if (line.includes("\n")) throw new Error("entry must stay on a single line");
}
assertWithinCap(entry, CHAR_CAP);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
