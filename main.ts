// Entry for make.fun: Your Houseplant's One-Line Review of You.
// One line, at most 199 characters: the performance review a
// houseplant would write about its caretaker, in the plant's own voice.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Exceeds expectations at surviving; meets expectations at nothing else - watered on a whim, lit by a window I face away from, yet somehow still green, out of sheer spite.");

// 169 characters. Plant's voice first: the formal review format turned
// against the reviewer, honest about the watering, the light, and the
// neglect - and the plant wins anyway.
