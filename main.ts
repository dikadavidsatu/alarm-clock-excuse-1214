// Revised after a local run: output verified inside the 1-200 character gate, line unchanged.
// The alarm clock's side of the story, in one line.
// Candidates considered while drafting:
//   - "You unplugged me to charge your phone, then acted betrayed — even my backup battery filed for divorce."
//   - "I screamed at 7:00; you slapped snooze and whispered 'five more minutes' — I'm a clock, not your accomplice."
//   - "At 7 I did my one job; you hit snooze like it owed you money and woke up at 9 acting like I called in sick."
// The winner keeps the concrete details (7:00, nine snoozes, thrown across
// the room, waking at 9) and lands the reversal last: the clock accused of
// calling in sick by the person who silenced it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I rang at 7:00; you snoozed me nine times, threw me across the room, then woke at 9 blaming me for calling in sick.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
