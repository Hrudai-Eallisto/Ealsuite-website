// Reads https://docs.ealsuite.com/docs/release-notes and saves the release count and the
// latest releases to src/data/releases.json for the "What's new" section.
// Runs before every build (npm "prebuild"). If the docs site can't be reached or its
// layout changes, it keeps the last saved file so the build never fails because of it.
import { readFileSync, writeFileSync } from "node:fs";

const SOURCE = "https://docs.ealsuite.com/docs/release-notes";
const OUT = new URL("../src/data/releases.json", import.meta.url);
const KEEP = 4;

const text = (html) =>
  html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;|​/g, " ").replace(/\s+/g, " ").trim();

function parse(html) {
  html = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "");
  const dateRe = /<h2[^>]*>([\s\S]*?)<\/h2>/g;
  const heads = [...html.matchAll(dateRe)]
    .map((m) => ({ at: m.index, end: m.index + m[0].length, label: text(m[1]) }))
    .filter((h) => /^\d{2}\/\d{2}\/\d{4}/.test(h.label));
  const releases = heads.map((h, i) => {
    const body = html.slice(h.end, heads[i + 1]?.at ?? html.length);
    const [d, m, y] = h.label.slice(0, 10).split("/");
    const sections = {};
    let current = "Other";
    for (const part of body.split(/(<h3[^>]*>[\s\S]*?<\/h3>)/)) {
      if (part.startsWith("<h3")) { current = /feature/i.test(part) ? "features" : /enhance/i.test(part) ? "enhancements" : "fixes"; continue; }
      for (const li of part.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)) {
        const t = text(li[1]);
        const cut = t.indexOf(":");
        const item = cut > 0 && cut < 90 ? { title: t.slice(0, cut).trim(), text: t.slice(cut + 1).trim() } : { title: t, text: "" };
        (sections[current] ??= []).push(item);
      }
    }
    return { date: `${y}-${m}-${d}`, features: sections.features ?? [], enhancements: sections.enhancements ?? [], fixes: (sections.fixes ?? []).length };
  });
  return releases;
}

async function main() {
  let previous = null;
  try { previous = JSON.parse(readFileSync(OUT, "utf8")); } catch {}
  try {
    const res = await fetch(SOURCE, { headers: { "user-agent": "ealsuite-website-build" }, signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const releases = parse(await res.text());
    if (releases.length < 10) throw new Error(`only found ${releases.length} releases; page layout may have changed`);
    const sorted = releases.sort((a, b) => b.date.localeCompare(a.date));
    const data = {
      source: SOURCE,
      fetchedAt: new Date().toISOString().slice(0, 10),
      count: sorted.length,
      first: sorted[sorted.length - 1].date,
      latest: sorted.slice(0, KEEP),
    };
    writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n");
    console.log(`release notes: ${data.count} releases, latest ${data.latest[0].date}`);
  } catch (err) {
    if (!previous) throw err;
    console.warn(`release notes: kept saved copy from ${previous.fetchedAt} (${err.message})`);
  }
}

main();
