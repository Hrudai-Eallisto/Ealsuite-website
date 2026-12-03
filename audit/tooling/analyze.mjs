import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.env.AUDIT_ROOT ? path.resolve(process.env.AUDIT_ROOT) : path.resolve(import.meta.dirname, '..'); const dir = path.join(ROOT, 'evidence', 'crawl');
const rows = [], issues = { console: [], failed: [], http: [], overflow: [], pageErr: [] }; const titles = {}, descs = {};
const typesOf = j => (j['@graph'] ?? [j]).map(n => n['@type']).flat();
for (const f of fs.readdirSync(dir).sort()) {
  const all = JSON.parse(fs.readFileSync(path.join(dir, f))); const d = all[0], s = d.seo;
  for (const r of all) {
    r.console.forEach(c => issues.console.push(`${r.url.replace(/https:\/\/[^/]+/, '')} [${r.viewport}] ${c.type}: ${c.text.slice(0, 160)}`));
    r.failedRequests.forEach(c => issues.failed.push(`${r.url.replace(/https:\/\/[^/]+/, '')} [${r.viewport}] ${c.url.slice(0, 110)} ${c.err}`));
    r.httpErrors.forEach(c => issues.http.push(`${r.url.replace(/https:\/\/[^/]+/, '')} [${r.viewport}] ${c.status} ${c.url.slice(0, 110)}`));
    r.pageErrors.forEach(c => issues.pageErr.push(`${r.url} [${r.viewport}] ${c}`));
    if (r.overflow?.horizontalScroll || r.overflow?.offenders?.length) issues.overflow.push({ url: r.url.replace(/https:\/\/[^/]+/, ''), vp: r.viewport, sw: r.overflow.scrollWidth, cw: r.overflow.clientWidth, off: r.overflow.offenders.slice(0, 3) });
  }
  const imgs = s.images;
  rows.push({ path: d.url.replace(/https:\/\/[^/]+/, ''), status: d.status, title: s.title, tl: s.titleLen, dl: s.descLen, h1: s.h1Count, h1text: s.headings.find(h => h.tag === 'H1')?.text, canonicalOk: s.canonical === d.url.replace('https://ealsuiteweb.vercel.app', 'https://ealsuite.com'), hreflang: s.hreflang.length, lang: s.lang,
    imgs: imgs.length, noAlt: imgs.filter(i => i.alt === null).length, emptyAlt: imgs.filter(i => i.alt === '').length, noDims: imgs.filter(i => !i.w || !i.h).length,
    oversized: imgs.filter(i => i.rendered[0] > 0 && i.natural[0] > i.rendered[0] * 2.2).map(i => `${i.src.split('/').pop()} ${i.natural[0]}->${i.rendered[0]}`),
    broken: imgs.filter(i => i.broken).length, schema: [...new Set(s.jsonld.flatMap(typesOf))].join(','), words: s.wordCount, ogImage: s.og.image?.split('/').pop(), ogType: s.og.type,
    heights: Object.fromEntries(all.map(r => [r.viewport, r.overflow?.pageHeight])), loadMs: d.loadMs,
    h2: s.headings.filter(h => h.tag === 'H2').length, skips: (() => { let prev = 0, sk = []; for (const h of s.headings) { const l = +h.tag[1]; if (prev && l > prev + 1) sk.push(`${'H' + prev}->${h.tag} "${h.text.slice(0, 30)}"`); prev = l; } return sk; })(),
    smallTargets: all.find(r => r.viewport === 'mobile-390')?.mobileStyles?.smallTargets?.length ?? null, videos: s.videos.length, scripts: s.scripts.map(x => new URL(x).host).filter((v, i, a) => a.indexOf(v) === i) });
  (titles[s.title] ??= []).push(d.url); (descs[s.description] ??= []).push(d.url);
}
const dupT = Object.entries(titles).filter(([k, v]) => v.length > 1), dupD = Object.entries(descs).filter(([k, v]) => v.length > 1);
fs.writeFileSync(path.join(ROOT, 'evidence', 'page-inventory.json'), JSON.stringify({ rows, issues, dupTitles: dupT, dupDescs: dupD }, null, 1));
console.log('pages', rows.length, 'console', issues.console.length, 'failed', issues.failed.length, 'http', issues.http.length, 'overflow', issues.overflow.length, 'pageErr', issues.pageErr.length, 'dupTitles', dupT.length, 'dupDescs', dupD.length);
for (const r of rows) console.log([r.path, r.status, r.tl, r.dl, 'h1:' + r.h1, r.canonicalOk ? 'can✓' : 'CAN✗', r.lang, 'img' + r.imgs, 'noAlt' + r.noAlt, 'noDim' + r.noDims, 'over' + r.oversized.length, 'w' + r.words, r.schema, r.skips.length ? 'SKIP:' + r.skips.join(';') : '', 'tgt' + r.smallTargets].join(' | '));
