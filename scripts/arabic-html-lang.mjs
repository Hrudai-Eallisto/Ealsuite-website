// After `next build`, two fixes to every Arabic page (out/ar/**.html):
//
// 1. Serve it with <html lang="ar" dir="rtl"> in the HTML itself.
//    The site has one root layout, so every exported page starts as <html lang="en-US">; the boot script fixes it
//    in the browser before first paint, but crawlers, link previews and readers without JavaScript see the raw HTML.
//    React leaves these attributes alone on hydration (the root <html> has suppressHydrationWarning).
//
// 2. Preload the Arabic Readex Pro file, as English pages preload the Latin one.
//    next/font preloads only the Latin file (SiteShell asks for subsets: ["latin"]; a second, Arabic instance would
//    declare the same family twice and make browsers download the Latin file twice). Without this preload the Arabic
//    file arrived after first paint, so Arabic text painted in a fallback font and the whole page was laid out again
//    when it swapped: Lighthouse mobile 87-89 on /ar/, 91-92 with the preload. On slow 4G first paint comes about
//    0.2 s later, but already in the right font. The file name is read from the built CSS, so hash changes are followed.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const out = join(process.cwd(), "out");

// The Readex Pro face whose unicode-range starts with the Arabic block (U+6??).
async function arabicFontHref() {
  const dir = join(out, "_next", "static", "chunks");
  for (const name of await readdir(dir)) {
    if (!name.endsWith(".css")) continue;
    const css = await readFile(join(dir, name), "utf8");
    for (const face of css.match(/@font-face\{[^}]*\}/g) ?? []) {
      if (!/font-family:\s*"?Readex Pro"?\s*;/.test(face) || !/unicode-range:\s*U\+6\?\?/.test(face)) continue;
      const file = /url\(\.\.\/media\/([^)]+\.woff2)\)/.exec(face)?.[1];
      if (file) return `/_next/static/media/${file}`;
    }
  }
  return null;
}

const fontHref = await arabicFontHref();
if (!fontHref) throw new Error("arabic-html-lang: no Arabic Readex Pro face found in the built CSS");
const preload = `<link rel="preload" href="${fontHref}" as="font" crossorigin="" type="font/woff2"/>`;

let lang = 0, preloaded = 0;
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) await walk(p);
    else if (entry.name.endsWith(".html")) {
      const html = await readFile(p, "utf8");
      let next = html.replace(/<html lang="en-US"/, '<html lang="ar" dir="rtl"');
      if (next !== html) lang++;
      if (!next.includes(`href="${fontHref}"`)) {
        // Right after the first font preload, so it is requested alongside the Latin file.
        const at = next.search(/<link rel="preload"[^>]*as="font"[^>]*\/>/);
        if (at < 0) throw new Error(`arabic-html-lang: no font preload in ${p}`);
        const end = next.indexOf("/>", at) + 2;
        next = next.slice(0, end) + preload + next.slice(end);
        preloaded++;
      }
      if (next !== html) await writeFile(p, next);
    }
  }
}
await walk(join(out, "ar"));
console.log(`arabic-html-lang: set lang="ar" dir="rtl" on ${lang} Arabic pages; preloaded ${fontHref.split("/").pop()} on ${preloaded}`);
