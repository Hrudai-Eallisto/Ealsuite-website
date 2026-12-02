// After `next build`: serve the Arabic pages with <html lang="ar" dir="rtl"> in the HTML itself.
// The site has one root layout, so every exported page starts as <html lang="en-US">; the boot script fixes it
// in the browser before first paint, but crawlers, link previews and readers without JavaScript see the raw HTML.
// React leaves these attributes alone on hydration (the root <html> has suppressHydrationWarning).
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = join(process.cwd(), "out", "ar");
let changed = 0;
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) await walk(p);
    else if (entry.name.endsWith(".html")) {
      const html = await readFile(p, "utf8");
      const next = html.replace(/<html lang="en-US"/, '<html lang="ar" dir="rtl"');
      if (next !== html) { await writeFile(p, next); changed++; }
    }
  }
}
await walk(root);
console.log(`arabic-html-lang: set lang="ar" dir="rtl" on ${changed} Arabic pages`);
