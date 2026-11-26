// Steady Ledger — the entry program (Node 22, standard library only).
//
// What it does: it hands the site in. It copies this folder's app/ (the
// static household-budget site) and screenshots/ into the output directory
// and writes dossier.json there with make.fun's own vendored library, so the
// summary the judge reads is exactly what the scorer computes from the
// files. vendor/makefun-frontend.ts is the kit's copy, left unchanged.
//
// Run it:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.)
// Serve the site while you work on it:  node serve.ts  →  http://localhost:8080

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

function main() {
  const root = path.dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const appDir = path.join(root, "app");
  const shotsDir = path.join(root, "screenshots");

  fs.mkdirSync(outDir, { recursive: true });
  fs.cpSync(appDir, path.join(outDir, "app"), { recursive: true });
  fs.mkdirSync(path.join(outDir, "screenshots"), { recursive: true });
  if (fs.existsSync(shotsDir)) {
    fs.cpSync(shotsDir, path.join(outDir, "screenshots"), { recursive: true });
  }

  // The scorer's own caps: at most 4 screenshots, none over 256 KiB; the
  // site itself at most 993 files and 16 MiB; the dossier's text budget.
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  fs.writeFileSync(path.join(outDir, "dossier.json"), dossier);

  const shots = fs.existsSync(shotsDir) ? fs.readdirSync(shotsDir).length : 0;
  const appFiles = fs.readdirSync(appDir).length;
  console.log(`Steady Ledger handed in: ${appFiles} entries in app/, ${shots} screenshots, dossier written to ${path.join(outDir, "dossier.json")}`);
}

main();
