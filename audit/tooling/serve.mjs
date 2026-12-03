// Serves ./out like a production CDN for audits: Brotli/gzip compression, long-lived caching for hashed assets,
// trailing-slash redirects, 404.html with status 404 (Arabic paths get the Arabic not-found page), and the same
// security headers as public/.htaccess. Usage: PORT=3200 node serve.mjs [path/to/out]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { brotliCompressSync, gzipSync, constants } from 'node:zlib';
import { extname, join, normalize, resolve } from 'node:path';

const root = resolve(process.argv[2] ?? join(import.meta.dirname, '..', '..', 'out'));
const port = Number(process.env.PORT || 3200);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.webm': 'video/webm', '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json' };
const compressible = /\.(html|css|js|json|txt|svg|xml|webmanifest)$/;
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline' https://analytics.ahrefs.com https://app.cal.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://app.cal.com https://cal.com; font-src 'self' data:; connect-src 'self' https://analytics.ahrefs.com https://app.cal.com https://cal.com; frame-src https://app.cal.com https://cal.com; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests";
const security = { 'x-content-type-options': 'nosniff', 'x-frame-options': 'SAMEORIGIN', 'referrer-policy': 'strict-origin-when-cross-origin', 'permissions-policy': 'camera=(), microphone=(), geolocation=()', 'content-security-policy': CSP };
const cache = new Map();

async function send(req, res, file, status = 200) {
  const ext = extname(file);
  const headers = { 'content-type': types[ext] ?? 'application/octet-stream', ...security, vary: 'accept-encoding',
    'cache-control': file.includes(`${'_next'}`) ? 'public, max-age=31536000, immutable' : ext === '.html' ? 'public, max-age=0, must-revalidate' : 'public, max-age=2592000' };
  let body = await readFile(file);
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
  if (range && (ext === '.mp4' || ext === '.webm')) {
    const start = range[1] ? Number(range[1]) : Math.max(0, body.length - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1;
    res.writeHead(206, { ...headers, 'content-range': `bytes ${start}-${end}/${body.length}`, 'accept-ranges': 'bytes', 'content-length': end - start + 1 });
    return res.end(body.subarray(start, end + 1));
  }
  const enc = req.headers['accept-encoding'] ?? '';
  if (compressible.test(file)) {
    const key = file + (enc.includes('br') ? ':br' : enc.includes('gzip') ? ':gz' : '');
    if (enc.includes('br')) { headers['content-encoding'] = 'br'; body = cache.get(key) ?? brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } }); }
    else if (enc.includes('gzip')) { headers['content-encoding'] = 'gzip'; body = cache.get(key) ?? gzipSync(body); }
    cache.set(key, body);
  }
  res.writeHead(status, { ...headers, 'content-length': body.length, 'accept-ranges': 'bytes' });
  res.end(req.method === 'HEAD' ? undefined : body);
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const pathname = url.pathname.replace(/(\/__next\.[^/]+)\.(__PAGE__\.txt)$/, '$1/$2');
  let file = join(root, normalize(decodeURIComponent(pathname)));
  if (!file.startsWith(root)) { res.writeHead(400); return res.end(); }
  try {
    const s = await stat(file);
    if (s.isDirectory()) {
      if (!url.pathname.endsWith('/')) { res.writeHead(308, { location: url.pathname + '/' + url.search }); return res.end(); }
      file = join(file, 'index.html'); await stat(file);
    }
    await send(req, res, file);
  } catch {
    const ar = url.pathname === '/ar' || url.pathname.startsWith('/ar/');
    try { await send(req, res, join(root, ar ? 'ar/page-not-found/index.html' : '404.html'), 404); } catch { res.writeHead(404); res.end('Not found'); }
  }
}).listen(port, () => console.log(`audit server: http://localhost:${port} (from ${root})`));
