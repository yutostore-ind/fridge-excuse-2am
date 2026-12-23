// The 2 AM Fridge Excuse — make.fun bounty entry.
// Task: the funniest one-line excuse a smart fridge gives at 2 AM when all
// the snacks are gone, under 15 words, gate: 1-100 chars UTF-8.
// Judge brief criteria, most important first:
//   1. On subject: smart fridge excuse, 2 AM, snacks gone.
//   2. Real laugh from the fridge's helplessness or guilt, not just "empty".
//   3. Fresh, surprising comic idea, not the first pun or stock joke.
//   4. The fridge itself speaking: clear voice, attitude or remorse.
//   5. Tight and punchy, every word carrying weight, at most 15 words.
//
// Ten candidates, scored against the brief (c1 subject / c2 helpless-guilt /
// c3 fresh / c4 fridge voice / c5 tight), each 0-5:
//  1. "I logged every snack leaving at 1:47. Can't say who. Snitches get unplugged."
//     5/5/5/5/5 — smart-fridge log + exact time, knows the culprit, too
//     scared to name them; "unplugged" is a fridge-specific death threat.
//  2. "11 p.m. you ate them, made me swear on my compressor not to tell."
//     5/4/4/5/4 — past-self culprit, compressor oath; guilt is borrowed.
//  3. "I tried ordering more; your card declined and the pickles are judging us both."
//     5/4/4/4/4 — smart-fridge ordering fails; pickles as witnesses.
//  4. "1:58: the cheese escaped with the crackers. I filmed it. I'm part of this."
//     5/4/4/4/4 — accomplice guilt, camera detail; escape is stock-ish.
//  5. "I kept the light on all night hoping snacks would come home. They didn't."
//     4/3/3/4/5 — sweet, but wistful rather than an excuse; no culprit.
//  6. "Technically, you ate tomorrow's snacks yesterday. I'm just the glowing witness with no alibi."
//     5/3/4/4/3 — glowing witness is vivid; 93 chars, wordiest, blamey.
//  7. "I beeped at the chips leaving. They beeped back. I respected the confidence."
//     5/3/4/4/5 — door-beep helplessness; chips leaving unexplained.
//  8. "Door open, light on, standards were... look, it's 2 a.m., I'm a fridge."
//     5/4/3/5/5 — strong voice, but no snack-specific turn.
//  9. "I hid one yogurt behind the kale for emergencies. This is not that emergency."
//     3/3/4/4/5 — funny, but a yogurt remains: snacks are not all gone (c1).
// 10. "The leftovers formed a union at midnight and voted the snacks off the shelf."
//     4/2/4/2/5 — fresh image, but the fridge never speaks or feels guilt.
//
// Position-swapped duels among the top 4 (1, 2, 3, 8), judged both orders:
//  1 vs 2 / 2 vs 1 -> 1 both ways: both blame a known culprit, but 1's fear
//    of being unplugged is helplessness the fridge owns; 2 only keeps a promise.
//  1 vs 3 / 3 vs 1 -> 1 both ways: 3 spreads the joke over card + pickles;
//    1 lands one escalating confession in three short beats.
//  1 vs 8 / 8 vs 1 -> 1 both ways: 8 has voice but no event; 1 has a logged
//    crime scene at 1:47 and a reason for silence.
//  2 vs 3 / 3 vs 2 -> 2 both ways (compressor oath beats declined card).
//  2 vs 8 / 8 vs 2 -> 2 both ways (specific culprit beats general shrug).
//  3 vs 8 / 8 vs 3 -> 3 both ways (pickles judging is a concrete image).
// Winner: candidate 1, consistent in both positions in every duel.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I logged every snack leaving at 1:47. Can't say who. Snitches get unplugged.";
const OUTPUT = "/output/entry.txt";
const MAX_CHARS = 100;
const MAX_WORDS = 14; // task says under 15 words; stay safely inside

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) throw new Error(`entry must be <=${MAX_WORDS} words, got ${words}`);
}

validate(ENTRY);
mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, ENTRY, "utf8");

// Read-back guard: the bytes on disk must match the entry exactly.
const written = readFileSync(OUTPUT, "utf8");
if (written !== ENTRY) {
  throw new Error(`read-back mismatch: ${JSON.stringify(written)}`);
}
validate(written);
console.log(`wrote ${written.length} chars, ${written.trim().split(/\s+/).length} words to ${OUTPUT}`);
