// Larder Ledger — make.fun best-household-budget-site-20261126-1457 entry.
// Node 22, standard library only.
//
// The site is app/ beside this file: plain static files a browser opens at
// app/index.html (ES modules, CSS, no build step, no network). This program
// hands it in: it copies app/ and screenshots/ to the output directory the
// grader gives it (/output, or MAKEFUN_OUTPUT_DIR when run locally) and writes
// /output/dossier.json with the vendored make.fun library, which the scorer
// requires to be byte for byte what its own copy writes — so leave
// vendor/makefun-frontend.ts exactly as it is.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The screenshots in screenshots/ are real renders of the site running in a
// browser (the first by name is the cover; one is a phone-sized view).
// shots.json beside them says which view each one was taken of.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps: at most 4 screenshots, each at most 256 KiB; app/
// at most 993 files and directories and 16 MiB in all; the dossier's text at
// most 160 KiB. Anything past them is refused, and a local run shows it
// before you submit.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const shots = existsSync(join(out, 'screenshots')) ? 'screenshots/' : 'no screenshots/';
  console.log(`handed in the site: app/ and ${shots} copied to ${out}, dossier.json written (${dossier.length} bytes)`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
