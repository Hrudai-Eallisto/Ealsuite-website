// Local preview of the static export, served the way Apache on cPanel serves it:
// /about/ -> out/about/index.html, unknown paths -> out/404.html with status 404.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = join(process.cwd(), "out");
const port = Number(process.env.PORT || 3000);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".txt": "text/plain; charset=utf-8", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".woff2": "font/woff2", ".xml": "application/xml" };

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  // Next.js requests /about/__next.about.__PAGE__.txt but exports /about/__next.about/__PAGE__.txt
  // (public/.htaccess has the same rewrite for Apache).
  const pathname = url.pathname.replace(/(\/__next\.[^/]+)\.(__PAGE__\.txt)$/, "$1/$2");
  let file = join(root, normalize(decodeURIComponent(pathname)));
  if (!file.startsWith(root)) { res.writeHead(400); return res.end(); }
  try {
    const s = await stat(file);
    if (s.isDirectory()) {
      if (!url.pathname.endsWith("/")) { res.writeHead(301, { Location: url.pathname + "/" + url.search }); return res.end(); }
      file = join(file, "index.html");
    }
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "Content-Type": types[".html"] });
    res.end(await readFile(join(root, "404.html")).catch(() => "Not found"));
  }
}).listen(port, () => console.log(`Preview: http://localhost:${port}/`));
