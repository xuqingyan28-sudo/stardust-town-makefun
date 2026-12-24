// Tiny static server for local play (Node 22+, no dependencies).
// Serves game/ and gives .ts files a JavaScript MIME type so the browser
// can run game/src/main.ts directly. Usage: node serve.ts [port]
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
const port = Number(process.argv[2] || 8080);
const types = { ".html": "text/html", ".ts": "text/javascript", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".json": "application/json" };
createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p === "/") p = "/index.html";
  const file = join(process.cwd(), "game", normalize(p).replace(/^(\.\.[/\\])+/, ""));
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404); res.end("not found"); }
}).listen(port, "127.0.0.1", () => console.log(`Starfall Town at http://127.0.0.1:${port}`));
