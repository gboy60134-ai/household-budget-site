// Steady Ledger — a tiny static server for local development only:
//   node serve.ts            →  http://localhost:8080
//   node serve.ts --port 9000
// Serves app/ and nothing else; refuses paths that escape it.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "app");
const portFlag = process.argv.indexOf("--port");
const port = portFlag >= 0 ? Number(process.argv[portFlag + 1]) || 8080 : 8080;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

http.createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const target = path.normalize(path.join(root, decodeURIComponent(url.pathname)));
  if (!target.startsWith(root)) { res.writeHead(403); res.end("forbidden"); return; }
  const file = target.endsWith(path.sep) ? path.join(target, "index.html") : target;
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
}).listen(port, () => console.log(`Steady Ledger at http://localhost:${port}`));
