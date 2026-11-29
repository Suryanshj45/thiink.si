// Serves the static export in out/ the way GitHub Pages does: optional base path,
// directory URLs redirect to a trailing slash, unknown paths get 404.html.
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out", import.meta.url));
const base = process.env.PAGES_BASE_PATH || "";
const port = Number(process.env.PORT) || 4173;

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

function isFile(path) {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

function send(res, status, file) {
  res.writeHead(status, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
}

createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }

  if (base && !pathname.startsWith(`${base}/`)) {
    res.writeHead(pathname === base ? 301 : 302, { Location: `${base}/` }).end();
    return;
  }
  const relative = pathname.slice(base.length) || "/";
  const target = join(root, normalize(relative));
  if (target !== root && !target.startsWith(root + sep)) {
    res.writeHead(400).end();
    return;
  }

  if (!relative.endsWith("/") && isFile(join(target, "index.html"))) {
    res.writeHead(301, { Location: `${pathname}/` }).end();
    return;
  }
  const file = [target, join(target, "index.html")].find(isFile);
  if (file) send(res, 200, file);
  else send(res, 404, join(root, "404.html"));
}).listen(port, "127.0.0.1", () => {
  console.log(`Previewing out/ at http://127.0.0.1:${port}${base}/`);
});
