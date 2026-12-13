// Lanterntide hand-in (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file into /output (or
// MAKEFUN_OUTPUT_DIR outside the grader) and writes /output/dossier.json
// with the vendored make.fun library, byte for byte as the gate rebuilds it.
// If screenshots/ is absent (text-only transports), the JPEGs are restored
// from the base64 copies in shots-src/ so the dossier still carries them.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });

const shotsOut = join(out, 'screenshots');
mkdirSync(shotsOut, { recursive: true });
if (existsSync(join(here, 'screenshots')) && readdirSync(join(here, 'screenshots')).length) {
  cpSync(join(here, 'screenshots'), shotsOut, { recursive: true });
} else if (existsSync(join(here, 'shots-src'))) {
  for (const name of readdirSync(join(here, 'shots-src')).sort()) {
    if (!name.endsWith('.b64')) continue;
    const b64 = readFileSync(join(here, 'shots-src', name), 'utf8').replace(/\s+/g, '');
    writeFileSync(join(shotsOut, name.slice(0, -4)), Buffer.from(b64, 'base64'));
  }
}

// The scorer's caps: dossier text, at most 4 screenshots of 256 KiB, and the
// game tree limits that share /output's own entry and size caps.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written to ' + out);
} catch (err) {
  console.error('main.ts: no dossier.json written: ' + (err instanceof Error ? err.message : String(err)));
  process.exitCode = 1;
}
