// Lighthouse 13 runs (mobile default + desktop preset), sequential to avoid CPU contention.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const BASE = process.env.AUDIT_BASE ?? 'https://ealsuiteweb.vercel.app';
const ROOT = process.env.AUDIT_ROOT ? path.resolve(process.env.AUDIT_ROOT) : path.resolve(import.meta.dirname, '..');
const OUT = process.env.AUDIT_LH_OUT ? path.resolve(process.env.AUDIT_LH_OUT) : path.join(ROOT, 'lighthouse'); fs.mkdirSync(OUT, { recursive: true });
const PAGES = process.env.AUDIT_PAGES ? process.env.AUDIT_PAGES.split(',') : ['/', '/features/', '/product-tour/', '/contact/', '/manufacturing-erp-uae/', '/why-ealsuite/', '/about/', '/blog/', '/blog/how-to-choose-erp-uae/', '/ar/'];
const slug = p => p === '/' ? 'home' : p === '/ar/' ? 'ar-home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '--');
const lh = path.join(import.meta.dirname, 'node_modules', 'lighthouse', 'cli', 'index.js');
const summary = [];
for (const p of PAGES) for (const form of (process.env.AUDIT_FORMS ?? 'mobile,desktop').split(',')) {
  const base = path.join(OUT, `${slug(p)}-${form}`);
  const args = [lh, BASE + p, '--output=json', '--output=html', `--output-path=${base}`, '--quiet', '--chrome-flags=--headless=new --no-first-run', '--max-wait-for-load=60000'];
  if (form === 'desktop') args.push('--preset=desktop');
  try { execFileSync(process.execPath, args, { stdio: 'inherit', timeout: 240000 }); }
  catch (e) { summary.push({ page: p, form, error: String(e.message).slice(0, 200) }); continue; }
  const r = JSON.parse(fs.readFileSync(base + '.report.json', 'utf8'));
  const a = r.audits, num = id => a[id]?.numericValue;
  summary.push({ page: p, form,
    scores: Object.fromEntries(Object.entries(r.categories).map(([k, c]) => [k, Math.round(c.score * 100)])),
    FCP: num('first-contentful-paint'), LCP: num('largest-contentful-paint'), TBT: num('total-blocking-time'), CLS: num('cumulative-layout-shift'), SI: num('speed-index'), TTI: num('interactive'),
    lcpElement: a['largest-contentful-paint-element']?.details?.items?.[0]?.items?.[0]?.node?.snippet ?? null,
    totalBytes: num('total-byte-weight'), requests: a['network-requests']?.details?.items?.length, bootupMs: num('bootup-time'), mainThreadMs: num('mainthread-work-breakdown'),
    failing: Object.values(a).filter(x => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== 'informative' && x.scoreDisplayMode !== 'notApplicable' && x.scoreDisplayMode !== 'manual').map(x => `${x.id}${x.displayValue ? ' (' + x.displayValue + ')' : ''}`) });
  console.log(p, form, JSON.stringify(summary.at(-1).scores), 'LCP', Math.round(summary.at(-1).LCP));
}
fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify({ lighthouse: '13.6.0', generated: new Date().toISOString(), host: BASE, summary }, null, 1));
console.log('DONE');
