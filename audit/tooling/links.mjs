// Checks every unique link found in the desktop crawl: internal (live host) and external.
import fs from 'node:fs';
import path from 'node:path';
const ROOT = process.env.AUDIT_ROOT ? path.resolve(process.env.AUDIT_ROOT) : path.resolve(import.meta.dirname, '..');
const dir = path.join(ROOT, 'evidence', 'crawl');
const BASE = process.env.AUDIT_BASE ?? 'https://ealsuiteweb.vercel.app';
const links = new Map(); const imgs = new Map();
for (const f of fs.readdirSync(dir)) {
  const d = JSON.parse(fs.readFileSync(path.join(dir, f)))[0];
  for (const l of d.seo?.links ?? []) { const u = l.href.split('#')[0]; if (!/^https?:/.test(u)) { links.set(l.href, links.get(l.href) ?? { pages: new Set(), scheme: true }); links.get(l.href).pages.add(d.url); continue; } if (!links.has(u)) links.set(u, { pages: new Set() }); links.get(u).pages.add(d.url); }
  for (const i of d.seo?.images ?? []) { if (!imgs.has(i.src)) imgs.set(i.src, { pages: new Set() }); imgs.get(i.src).pages.add(d.url); }
}
const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0 Safari/537.36' };
async function check(u) {
  try { let r = await fetch(u, { method: 'HEAD', redirect: 'manual', headers: UA, signal: AbortSignal.timeout(20000) });
    if ([405, 403, 404, 501].includes(r.status) && !u.startsWith(BASE)) r = await fetch(u, { method: 'GET', redirect: 'manual', headers: UA, signal: AbortSignal.timeout(20000) });
    return { status: r.status, location: r.headers.get('location') };
  } catch (e) { return { status: 'ERR', error: e.cause?.code || e.message.slice(0, 80) }; }
}
const out = [];
const entries = [...links].filter(([u, v]) => !v.scheme);
for (let i = 0; i < entries.length; i += 8) {
  const batch = entries.slice(i, i + 8);
  out.push(...await Promise.all(batch.map(async ([u, v]) => ({ url: u, internal: u.startsWith(BASE), ...(await check(u)), foundOn: v.pages.size, example: [...v.pages][0] }))));
}
const imgOut = [];
for (const [u, v] of imgs) { if (!u) continue; imgOut.push({ url: u, ...(await check(u)), foundOn: v.pages.size }); }
const schemes = [...links].filter(([u, v]) => v.scheme).map(([u, v]) => ({ href: u, foundOn: v.pages.size }));
fs.writeFileSync(path.join(ROOT, 'evidence', 'link-check.json'), JSON.stringify({ checked: out.length, problems: out.filter(o => o.status === 'ERR' || o.status >= 400), redirects: out.filter(o => o.status >= 300 && o.status < 400), images: { checked: imgOut.length, problems: imgOut.filter(o => o.status === 'ERR' || o.status >= 400) }, nonHttp: schemes, all: out }, null, 1));
console.log('links', out.length, 'problems', out.filter(o => o.status === 'ERR' || o.status >= 400).length, 'redirects', out.filter(o => o.status >= 300 && o.status < 400).length, 'images', imgOut.length, 'img problems', imgOut.filter(o => o.status === 'ERR' || o.status >= 400).length);
