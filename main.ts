// The Household Ledger — main.ts
// Hands the site in: copies app/ and screenshots/ from this repository into
// the output directory, then writes /output/dossier.json with buildDossier
// from vendor/makefun-frontend.ts. Node 22, standard library only, no
// network, no build step. Everything resolves from this script's own
// directory, never from the working directory, so the grader can run it
// from anywhere with a read-only source tree.

import { buildDossier } from "./vendor/makefun-frontend.ts";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

function copyTree(src, dest) {
  // A sorted, deterministic copy: directories first in name order, then files.
  const entries = readdirSync(src, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  mkdirSync(dest, { recursive: true });
  let files = 0;
  for (const e of entries) {
    const from = join(src, e.name);
    const to = join(dest, e.name);
    if (e.isDirectory()) {
      files += copyTree(from, to);
    } else if (e.isFile()) {
      cpSync(from, to);
      files += 1;
    }
  }
  return files;
}

function main() {
  const appDir = join(HERE, "app");
  const shotsDir = join(HERE, "screenshots");
  if (!existsSync(join(appDir, "index.html"))) {
    throw new Error("app/index.html is missing from the repository");
  }
  mkdirSync(OUT, { recursive: true });
  const appFiles = copyTree(appDir, join(OUT, "app"));
  const shotFiles = existsSync(shotsDir) ? copyTree(shotsDir, join(OUT, "screenshots")) : 0;
  if (shotFiles < 3 || shotFiles > 4) {
    throw new Error(`expected 3 or 4 screenshots, found ${shotFiles}`);
  }
  const dossier = buildDossier(OUT, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  // The dossier must be stable: rebuilding it from the same files gives the
  // same bytes, which is what the grader checks when it runs us twice.
  const rebuilt = buildDossier(OUT, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  if (Buffer.compare(Buffer.from(dossier), Buffer.from(rebuilt)) !== 0) {
    throw new Error("dossier is not stable across rebuilds");
  }
  writeFileSync(join(OUT, "dossier.json"), dossier);
  const indexBytes = statSync(join(appDir, "index.html")).size;
  console.log(`household ledger: copied ${appFiles} app files (${indexBytes} byte index.html) and ${shotFiles} screenshots to ${OUT}`);
  console.log(`household ledger: dossier.json is ${dossier.length} bytes (rebuild identical)`);
}

main();
