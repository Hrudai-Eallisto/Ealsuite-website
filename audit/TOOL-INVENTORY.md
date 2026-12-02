# Tool inventory

Audit date: 2 December 2026. Target: https://ealsuiteweb.vercel.app/ (Vercel preview of this repository) and the source in this folder.

## Environment discovered

| Item | Value |
|---|---|
| OS | Windows 11 Home 10.0.26300 |
| Shells | Git Bash (POSIX) and Windows PowerShell 5.1 |
| Node.js | v26.13.1 |
| npm | 11.20.0 (pnpm and yarn not installed) |
| Project package manager | npm (`package-lock.json`) |
| Project framework | Next.js 16.4.5, React 19.3.1, TypeScript 5.9.3, `output: "export"` (static) |
| Project test/audit tooling before audit | none (the only scripts are `dev`, `build`, `start`, `lint` = `tsc --noEmit`) |
| Browsers | Google Chrome 158.0.8127.88 (system), Edge 158, an old Playwright Chromium build (chromium-1140) |
| Claude Code | running inside the Claude desktop app; **no `claude` CLI on PATH** (`where claude` finds nothing) |
| MCP browser tools already available in the session | built-in browser pane (`mcp__Claude_Browser__*`) and Claude in Chrome |
| Screaming Frog SEO Spider | **not installed** (checked both Program Files folders) |
| Java | OpenJDK 1.8 present (not used) |

## Isolation decision

All audit tooling was installed into a **separate package at `audit/tooling/`** (its own `package.json` and
`node_modules`). The website's own `package.json`, `package-lock.json` and `node_modules` were **not touched**, so no
production or build configuration changed. `git status` outside `audit/` is unchanged.

Before committing, consider adding `audit/tooling/node_modules/` to `.gitignore` (it is 224 MB). I did not edit
`.gitignore` because the brief forbids configuration changes outside `audit/`.

## Tools

| Tool | Purpose | Install command (run in `audit/tooling`) | Version | Status | Verification |
|---|---|---|---|---|---|
| Playwright (library) | Browser automation: crawl, screenshots at 5 viewports, computed styles, overflow, console/network capture, keyboard checks | `npm install --save-dev --save-exact playwright@1.65.2` | 1.65.2 (stable `latest` tag) | Installed | `verify.mjs` launched system Chrome 158 via `channel: 'chrome'`, loaded the live home page (HTTP 200, title read back) |
| @axe-core/playwright | Automated WCAG 2.0/2.1/2.2 A+AA and best-practice scans | `npm install --save-dev @axe-core/playwright` | 4.14.1 (axe-core 4.14.1) | Installed | `verify.mjs` ran an axe analysis on the live home page; full run: 87 scans completed |
| Lighthouse | Performance, Accessibility, Best Practices, SEO; mobile and desktop | `npm install --save-dev lighthouse` | 13.6.0 | Installed | `npx lighthouse --version` → 13.6.0; 20 reports written to `audit/lighthouse/` |
| Chrome DevTools MCP | DevTools diagnostics over MCP (performance traces, network, console, emulation) | `npm install --save-dev chrome-devtools-mcp` | 1.14.0 | Installed, **not registered** | `npx chrome-devtools-mcp --version` → 1.14.0; `--help` lists performance, network, emulation and debugging tool categories |
| Playwright MCP | Browser automation over MCP | `npm install --save-dev @playwright/mcp` | 0.0.86 (bundles Playwright 1.66 alpha) | Installed, **not registered** | `npx @playwright/mcp --version` → 0.0.86 |
| Built-in browser pane (existing) | Manual visual checks | already available | — | Available | Not needed beyond the scripted Playwright runs |
| curl | HTTP headers, robots.txt, sitemap.xml, production-domain checks | system | — | Available | Used for all header evidence in `SEO-AUDIT.md` |

### Why the MCP servers are installed but not registered

The brief's preferred command is `claude mcp add playwright -- npx -y @playwright/mcp@latest`. That needs the
`claude` CLI, which is not on this machine's PATH (the session runs inside the desktop app), and a newly added MCP
server only loads after a restart of the session. So in this session:

- both servers are installed locally and their binaries verified (versions above);
- the equivalent capabilities were exercised directly through the **Playwright library** (same engine as Playwright
  MCP) and **Lighthouse** (the performance/audit engine Chrome DevTools uses), which are scriptable and repeatable;
- installing and running a second, MCP-wrapped copy of the same engine would have been redundant (rule 14).

To register them for future sessions, add this to the project's `.mcp.json` (or run the commands from a terminal
that has the `claude` CLI) and restart the session; it will ask you to approve the servers:

```json
{
  "mcpServers": {
    "playwright": { "command": "npx", "args": ["-y", "@playwright/mcp@0.0.86"] },
    "chrome-devtools": { "command": "npx", "args": ["-y", "chrome-devtools-mcp@1.14.0"] }
  }
}
```

## Tools evaluated and not installed

| Tool | Decision |
|---|---|
| Screaming Frog SEO Spider | Not installed and not licensed here. Not bypassed. Replaced by a Playwright crawl of every sitemap URL, `links.mjs` (HTTP status of every link and image), metadata extraction and Lighthouse SEO. |
| @crawlee/playwright | Not needed: the site has 58 sitemap URLs and plain `<a>` links; the Playwright crawl covered them all. |
| Pa11y | Redundant with axe-core (Pa11y's default runner is axe or HTML_CodeSniffer). |
| WebPageTest | Needs an API key/account; not available. Lighthouse lab data used instead. |
| W3C HTML validator / Schema.org validator / Google Rich Results Test | Online validators would mean sending page content to a third party; JSON-LD was parsed and checked locally (all blocks parse; types listed in `SEO-AUDIT.md`). Run the Rich Results Test on `ealsuite.com` after launch. |
| Browser MCP (browsermcp.io) | Redundant with Playwright and the built-in browser. |

## Audit scripts (all in `audit/tooling/`)

| Script | What it does | Output |
|---|---|---|
| `verify.mjs` | Smoke test of Playwright + Chrome + axe | console |
| `crawl.mjs` | Every sitemap URL; English pages at 1440, 1366, 768, 390, 360; Arabic pages at 1440 and 390. Viewport + full-page JPEG, console/page errors, failed requests, HTTP ≥400, horizontal overflow, SEO tags, headings, images, links, JSON-LD, computed styles | `audit/screenshots/<page>/`, `audit/evidence/crawl/*.json` |
| `analyze.mjs` | Aggregates the crawl | `audit/evidence/page-inventory.json` |
| `axe.mjs` | axe-core, tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice`; all 58 URLs at 1440, all 29 English URLs at 390 | `audit/accessibility/axe/*.json`, `audit/accessibility/axe-summary.json` |
| `interactions.mjs` | Intro overlay timing, keyboard tab order, mega-menu keyboard behaviour, mobile menu focus, booking embed, language switch, 404s, legacy URLs, tabs widget, reduced motion | `audit/accessibility/manual-interaction-checks.json`, `audit/screenshots/_interactions/` |
| `links.mjs` | HTTP status of every unique link (93) and image (45) | `audit/evidence/link-check.json` |
| `lighthouse.mjs` | Lighthouse 13.6 on 10 pages × mobile + desktop, sequential | `audit/lighthouse/*.report.html/json`, `audit/lighthouse/summary.json` |
| `probe*.mjs` | One-off verification probes (logo strip, overflow source, lazy images) | console / `_interactions` screenshots |

Re-run any of them with `node <script>.mjs` from `audit/tooling/`.

## Limitations

- Lab measurements only (Lighthouse simulated throttling on this machine). No field data (CrUX) exists for the
  Vercel preview, and ealsuite.com still serves the old WordPress site, so its field data is not comparable.
- The live target is a **Vercel preview**. The production host will be cPanel/LiteSpeed using `public/.htaccess`
  (redirects, cache and security headers), which Vercel ignores. Header and redirect findings are reported for both.
- Screen-reader testing was not done with NVDA/JAWS/VoiceOver; findings come from the accessibility tree, ARIA
  attributes and keyboard behaviour.
- The cal.com booking iframe is third-party and was excluded from axe scans.
