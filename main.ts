// Taste of Home: one line, one trick.
//
// Judge order: (1) a named dish plus the one trick that makes it
// taste like home; (2) mouth-watering on the page; (3) a smile that
// grows out of the cooking; (4) one concrete, doable move;
// (5) one natural utterance at your own table, not a pitch.
// Saturation scan of 1,993 field titles: grandma (172), rendang
// (110) and fried rice (59) clusters are crowded; banana bread (7)
// is nearly empty. The single trick is pulling the loaf three
// minutes early, judged by the glistening crack and warm-butter
// smell, and Dad eating the end slice standing up 'to check for
// poison' is the family turn, landing last.
// Revision pass (13 Dec): re-read against the five criteria and
// kept the entry verbatim — the trick stays sensory and doable
// (three minutes early, glistening crack), the smile stays inside
// the cooking (the standing end slice), and the line still reads
// as one utterance at the table rather than a pitch.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Dad's banana bread tastes like home if you pull it three minutes early, while the crack on top still glistens and smells of warm butter; he eats the end slice standing up, 'to check for poison.'";

// Guard the one-line gate locally so a stray edit cannot ship a
// line over the 200-character cap or split it across lines.
function render(entry: string): string {
  if (entry.includes("\n")) throw new Error("entry must be a single line");
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`entry is ${entry.length} characters`);
  }
  return entry;
}

function main(): void {
  const line = render(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), line, "utf-8");
  } catch {
    // The printed line still counts if /output is not writable locally.
  }
  console.log(line);
}

main();
