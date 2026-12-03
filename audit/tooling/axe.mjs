// axe-core WCAG 2.2 AA scan of every sitemap URL (desktop 1440) and every English URL at mobile 390.
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.AUDIT_BASE ?? 'https://ealsuiteweb.vercel.app';
const ROOT = process.env.AUDIT_ROOT ? path.resolve(process.env.AUDIT_ROOT) : path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'accessibility', 'axe');
fs.mkdirSync(OUT, { recursive: true });
const urls = fs.readFileSync(path.join(ROOT, 'evidence', 'urls.txt'), 'utf8').trim().split(/\r?\n/).map(u => u.replace('https://ealsuite.com', BASE));
const slug = u => { const p = new URL(u).pathname.replace(/^\/|\/$/g, ''); return p === '' ? 'home' : p === 'ar' ? 'ar-home' : p.replace(/\//g, '--'); };
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

const browser = await chromium.launch({ channel: 'chrome' });
const summary = [];
const jobs = [];
for (const u of urls) {
  jobs.push({ u, vp: { name: 'desktop-1440', width: 1440, height: 900, mobile: false } });
  if (!new URL(u).pathname.startsWith('/ar')) jobs.push({ u, vp: { name: 'mobile-390', width: 390, height: 844, mobile: true } });
}
async function run({ u, vp }) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile });
  await ctx.addInitScript(() => { try { sessionStorage.setItem('ealsuite-visited', '1'); } catch (e) {} });
  const page = await ctx.newPage();
  await page.goto(u, { waitUntil: 'load', timeout: 60000 });
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 100)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(800);
  const res = await new AxeBuilder({ page }).withTags(TAGS).exclude('#my-cal-inline').analyze();
  const slim = res.violations.map(v => ({ id: v.id, impact: v.impact, tags: v.tags.filter(t => t.startsWith('wcag') || t === 'best-practice'), help: v.help, helpUrl: v.helpUrl, count: v.nodes.length,
    nodes: v.nodes.slice(0, 8).map(n => ({ target: n.target.join(' '), html: n.html.slice(0, 220), summary: (n.failureSummary || '').slice(0, 300) })) }));
  const file = `${slug(u)}__${vp.name}.json`;
  fs.writeFileSync(path.join(OUT, file), JSON.stringify({ url: u, viewport: vp.name, axe: res.testEngine.version, violations: slim, incomplete: res.incomplete.map(i => ({ id: i.id, count: i.nodes.length })), passes: res.passes.length }, null, 1));
  summary.push({ url: u, viewport: vp.name, violations: slim.map(v => ({ id: v.id, impact: v.impact, count: v.count })) });
  await ctx.close();
}
const queue = [...jobs]; let n = 0;
await Promise.all([0, 1, 2].map(async () => { while (queue.length) { const j = queue.shift(); try { await run(j); } catch (e) { summary.push({ url: j.u, viewport: j.vp.name, error: e.message.slice(0, 200) }); } console.log(`[${++n}/${jobs.length}] ${j.u} ${j.vp.name}`); } }));
await browser.close();
// Aggregate
const agg = {};
for (const s of summary) for (const v of s.violations || []) { agg[v.id] ??= { impact: v.impact, pages: 0, nodes: 0, urls: [] }; agg[v.id].pages++; agg[v.id].nodes += v.count; if (agg[v.id].urls.length < 60) agg[v.id].urls.push(`${new URL(s.url).pathname} (${s.viewport})`); }
fs.writeFileSync(path.join(ROOT, 'accessibility', 'axe-summary.json'), JSON.stringify({ generated: new Date().toISOString(), tags: TAGS, scans: summary.length, byRule: agg, perPage: summary }, null, 1));
console.log('DONE', JSON.stringify(Object.fromEntries(Object.entries(agg).map(([k, v]) => [k, `${v.impact} pages:${v.pages} nodes:${v.nodes}`])), null, 1));
