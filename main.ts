// HomeLedger — the hand-in program for the household budget site.
//
// This program gathers the finished site and hands it to make.fun: it
// copies the site's own files (app/) and the screenshots of the running
// site (screenshots/) into the output directory, then asks the kit's
// dossier builder to describe everything in dossier.json. The grader
// rebuilds that dossier from the same files and expects the two to match
// byte for byte, so this program adds nothing of its own — it only moves
// files and lets the library do the describing.
//
// It runs on Node 22 with the standard library only. Where the output
// should go comes from MAKEFUN_OUTPUT_DIR; outside the grader that
// defaults to /output.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-frontend.ts';

// How much the dossier may hold, from the competition's gate: the text
// of the site's source, at most four screenshots of at most 256 KiB
// each, and the app itself at most 993 entries and 16 MiB in all.
const TEXT_BUDGET = 163840;
const SHOT_COUNT = 4;
const SHOT_BUDGET = 262144;
const APP_ENTRY_BUDGET = 993;
const APP_BYTE_BUDGET = 16777216;

// The two trees this repository hands in, named beside this file.
const TREES_TO_HAND_IN = ['app', 'screenshots'] as const;

// This file's own directory is the repository root.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// The grader sets MAKEFUN_OUTPUT_DIR; anywhere else, /output stands in.
const handInDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

/** Move one whole tree (app/ or screenshots/) into the output directory. */
function handInTree(treeName: string): void {
  cpSync(join(repoRoot, treeName), join(handInDir, treeName), {
    recursive: true,
  });
}

mkdirSync(handInDir, { recursive: true });
for (const treeName of TREES_TO_HAND_IN) {
  handInTree(treeName);
}

// The library reads the freshly copied trees and writes the dossier
// from them; the same trees always give the same bytes.
const dossier = buildDossier(handInDir, {
  text_max_bytes: TEXT_BUDGET,
  screenshots: { max: SHOT_COUNT, max_bytes: SHOT_BUDGET },
  app_max_files: APP_ENTRY_BUDGET,
  app_max_bytes: APP_BYTE_BUDGET,
});

writeFileSync(join(handInDir, 'dossier.json'), dossier);
