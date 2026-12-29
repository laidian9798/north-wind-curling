// NORTH WIND · 北风 — entry hand-in program (Node 22+, standard library only).
//
// The game itself is the static site under game/ (a single index.html, no build
// step, no network). This program copies game/ and screenshots/ next to this
// file into the output directory and writes dossier.json there with the
// vendored make.fun library, so the judge reads exactly what was handed in.
//
//   node serve.ts                                  play it at localhost:8080
//   MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts       hand it in locally
// (In the grader, /output is the output directory and MAKEFUN_OUTPUT_DIR is unset.)

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly and early if the screenshots were never taken: an entry with no
// cover shot is refused by the dossier anyway, but a clear message here saves
// a round trip. The first screenshot by name is the cover.
const shotsDir = join(here, 'screenshots');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => /\.(png|jpe?g)$/i.test(name)).sort()
  : [];
if (shots.length < 3) {
  console.error(
    `main.ts: screenshots/ holds ${shots.length} image(s), need 3 or 4 PNG/JPEG renders ` +
      'of the game (see shots.json for the ?shot= states to capture). Nothing handed in.',
  );
  process.exit(1);
}
if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('main.ts: game/index.html is missing — there is no game to hand in.');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// The scorer's caps: 160 KiB of dossier text, at most 4 screenshots of at most
// 256 KiB each, at most 993 entries / 48 MiB under game/, paths up to 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`main.ts: handed in game/ + ${shots.length} screenshots (${shots.join(', ')})`);
  console.log(`main.ts: cover shot is ${shots[0]} (first by name)`);
  console.log(`main.ts: wrote ${join(out, 'dossier.json')} (${dossier.length} bytes)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written — the entry breaks a cap: ${err.message}`);
    console.error('main.ts: check screenshot sizes (<=256 KiB each, max 4) and game/ file count.');
    process.exit(1);
  }
  throw err;
}
