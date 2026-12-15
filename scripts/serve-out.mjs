#!/usr/bin/env node
// Serves the static export in out/ (next.config.ts sets output: "export",
// so `next start` no longer works). Used by `pnpm start` and CI E2E.
// Usage: node scripts/serve-out.mjs [--port 3000]
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

const root = path.resolve("out");
const portFlag = process.argv.indexOf("--port");
const port = Number(
  portFlag >= 0 ? process.argv[portFlag + 1] : (process.env.PORT ?? 3000),
);

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

function isFile(file) {
  try {
    return statSync(file).isFile();
  } catch {
    return false;
  }
}

/** Maps a URL path to a file in out/: exact file, `.html`, or `index.html`. */
function resolveFile(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  const base = path.join(root, decoded);
  if (base !== root && !base.startsWith(root + path.sep)) return null;
  for (const candidate of [
    base,
    `${base}.html`,
    path.join(base, "index.html"),
  ]) {
    if (isFile(candidate)) return candidate;
  }
  return null;
}

function send(res, status, file) {
  const type = types[path.extname(file).toLowerCase()];
  res.writeHead(status, type ? { "Content-Type": type } : {});
  createReadStream(file).pipe(res);
}

createServer((req, res) => {
  let urlPath = "/";
  try {
    urlPath = new URL(req.url ?? "/", "http://localhost").pathname;
  } catch {
    // Malformed URL: fall through to 404.
  }
  const file = resolveFile(urlPath);
  if (file) {
    send(res, 200, file);
    return;
  }
  const notFound = path.join(root, "404.html");
  if (isFile(notFound)) {
    send(res, 404, notFound);
    return;
  }
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
}).listen(port, () => {
  console.log(`Serving out/ at http://localhost:${port}`);
});
