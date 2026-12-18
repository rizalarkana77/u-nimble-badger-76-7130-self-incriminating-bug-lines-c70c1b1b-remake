// Self-Incriminating Bug Lines: The Long Comedy Jam (remake entry)
// Writes one bug-report subject line (1-200 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default: /output/entry.txt).
//
// Why a new angle: the original entry (smart lock set to a wedding
// anniversary, three years guessed) ranked 1786/4291 in round 1 —
// outside the top 10. It was long (108 chars) and the blunder needed
// a beat to unpack. This remake goes shorter, more everyday, and
// puts the confession in the last three words.
//
// Candidates weighed against the judge brief (reporter obviously to
// blame; laugh from the situation, not a tech in-joke; one breath;
// turn on the last few words; concrete, fresh detail):
// - Password manager whose password is stored inside it: sharp and
//   short, but a stock computer joke and a tech in-joke.
// - Doorbell camera flagging the owner waving at it to test it:
//   visual and fresh, but longer and the fault is only implied.
// - Printer printing 47 copies because Print was hit 47 times:
//   relatable, but the number-matching gag explains itself slowly.
// - Card reported stolen while sitting in the reporter's other hand:
//   good visual, but absent-minded-object jokes are a crowded field.
// - Boss's emails vanishing after the reporter marked the last 40
//   as spam: chosen. Everyone with a job gets it in one breath,
//   the blunder is a deliberate repeated act (40 times, not once),
//   the concrete number makes it a specific silly mistake, and the
//   turn lands on the final words "as spam" — the filter is doing
//   exactly what it was trained to do, by the reporter himself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision after a local run: "vanishing" is deader-pan than
// "disappearing", and dropping "of them" tightens the line to one
// breath with the confession still landing on the last words.
const LINE =
  "BUG: My boss's emails keep vanishing — I marked the last 40 as spam";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line is ${LINE.length} characters, outside 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character line to ${join(outDir, "entry.txt")}`);
