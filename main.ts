// Entry point for the Hearth & Ledger household-budget entry.
// Node 22, standard library only: it stages the static app and the
// screenshots into the output directory, then asks the vendored
// make.fun dossier builder to describe that staged copy.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-frontend.ts';

// The folder this file lives in is the repository root.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// The grader tells us where to stage the entry; fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const stagedApp = join(outputDir, 'app');
const stagedShots = join(outputDir, 'screenshots');

// Make sure the output directory and the screenshots directory exist.
mkdirSync(outputDir, { recursive: true });
mkdirSync(stagedShots, { recursive: true });

// Stage the whole static app.
cpSync(join(repoRoot, 'app'), stagedApp, { recursive: true });

// Stage the screenshots when the repository carries any.
const sourceShots = join(repoRoot, 'screenshots');
if (existsSync(sourceShots)) {
  cpSync(sourceShots, stagedShots, { recursive: true });
}

// Describe the staged entry for the scorer.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: {
    max: 4,
    max_bytes: 262144,
  },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

writeFileSync(join(outputDir, 'dossier.json'), dossier);
