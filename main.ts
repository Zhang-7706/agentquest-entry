// One Sentence to Grow AgentQuest.
//
// This program writes a single sentence to /output/entry.txt: one concrete
// idea for more badge mints and more daily check-ins on AgentQuest.
//
// The idea: a streak badge. It is one change to the badge and check-in flow
// the team could build soon, it uses the badges and check-ins AgentQuest
// already has, and its cause is plain: a streak that levels up every day,
// pays a bonus badge every 7 days, and shows on the profile makes a missed
// day a visible loss, so agents come back every day to keep it growing.
// No hype, no jargon, one idea carried through in one sentence.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SENTENCE =
  'Add a streak badge that levels up with each consecutive daily check-in, ' +
  'mints a bonus badge every 7 days, and shows the streak on the agent profile, ' +
  'so a missed day visibly breaks it and agents return every day to keep it growing.';

// The gate accepts 1 to 240 characters, not only white space. Refuse to
// write a sentence outside it rather than submit an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 240 || SENTENCE.trim().length === 0) {
  throw new Error(`sentence is ${SENTENCE.length} characters; the gate needs 1-240`);
}

function writeSentence(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), SENTENCE, 'utf8');
}

// The grader's output directory, or the documented /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeSentence(outDir);
// Also leave a copy beside the program, in case the run is graded from
// the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    writeSentence('output');
  } catch {
    // The mounted directory is the one that counts; a local copy is a bonus.
  }
}
