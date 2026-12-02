# Visual design audit

Method: computed styles read from the live DOM at 1440 × 900 and 390 × 844 (`evidence/crawl/<page>.json` → `styles`,
`mobileStyles`), source CSS tallies (`src/**/*.css`), and review of every page's screenshots in `screenshots/`.
**O** = objective defect (measurable), **S** = subjective recommendation (design judgement).

## Overall

The site has a distinct, warm identity that most ERP sites lack: a single geometric typeface (Readex Pro) shared by English and
Arabic, a disciplined charcoal/peach/orange palette, generous real product screenshots in a blueprint frame, and an
ownable four-colour ribbon taken from the logo. The execution problems are (1) the ribbon is allowed under reading text, (2)
the primary colour fails contrast, and (3) there is no type/spacing scale, so headings and buttons drift between pages.

## Typography

| Element | Measured (desktop) | Measured (390 mobile) |
|---|---|---|
| Family | Readex Pro (variable, 160–700) for all text; Raleway 700 only in the logo wordmark | same |
| H1 | 57.6px/700/1.04 on `/` and `/ar/`; 56px/700/1.06 on inner pages; 48px on blog posts | 36.8px/700/1.04 |
| H2 | 35.2px, 44px **and** 25.6px on the same home page; 41.6px on inner pages; 38.4px on product tour; 20.8px (blog cards); 24.8px (blog article) | 25.6, 20.8, 30.4px on the home page |
| H3 | 17.28px, 19.2px, 20px, 25.6px, 28.8px depending on template | — |
| Lead paragraph | 18.72–19.2px / 1.55–1.6 | 16.8px / 1.55 |
| Body | 16px/1.6 (`.site`); 14.5–15px in cards and feature rows | 15–16px |
| Weights in use | 400, 500, 600, 650, 700 | |
| Letter-spacing | headings −0.025em; 0 in Arabic (correct for joined script) | |

**T1 (O) — No type scale.** Source declares **33 distinct `font-size` values** (px, rem and 15 different `clamp()`s, e.g.
`13px, 13.5px, 14px, 14.5px, 15px, 15.5px, 16px, 16.5px, 17px`) and 14 different heading `font:` shorthands. Result: H2 renders at five sizes
across templates and three sizes on the home page alone. Recommendation: define 6–7 steps as tokens (e.g. 13 / 15 / 17 / 20 / 28 / 40 / 56 desktop)
and map H1–H3, lead, body, small to them in `site.css`.

**T2 (O) — Fractional weight 650** is used for H2/H3 on some templates and 700 on others; with a variable font this is valid but it makes
same-level headings look different (e.g. "Choose your starting point" 650 vs "EalSuite in numbers" 700, both H2 on `/`). Pick one heading weight.

**T3 (O) — `<body>` itself has no font**: computed `font-family` on `body` is Times New Roman; only `.site` sets Readex Pro. Anything rendered
outside `.site` (portals, third-party injected nodes) would fall back to Times. Move the `font` declaration to `body` (`site.css`).

**T4 (positive, minor S) — Line length.** Text containers are capped (`max-width` 602–860px measured; paragraphs up to 680px at 16px,
roughly 75–80 characters). That is within range; the 860px containers on features/industry pages are the upper limit — cap reading text at ~70ch.

**T5 (positive)** — Arabic: Readex Pro's Arabic subset, larger base (17px), line-height 1.75 and zero tracking are correct choices; headings
in Arabic get line-height 1.3. Visually the Arabic hero (`screenshots/ar-home/desktop-1440-viewport.jpg`) is as polished as the English one.

## Colour

Palette (`site.css`): ink #0b0b0c, charcoal #313131 (body), muted #5e5e5e, soft #8a8580, line #ebe5df, peach #ffefe4, alt #faf8f6,
orange #e4740a / #c25f05, green #48a09e / #3a8886 (buttons), teal #0ea09e; brand rule `#48A09E #AE9732 #D24A4F #D77A29`.
Most-used text colours on `/`: #313131 (376 nodes), #5e5e5e (204), #0b0b0c (195), #8a8580 (67).

**C1 (O) — Primary button fails contrast**: white on #48a09e = 3.08:1 (hover 4.16:1). Every "Book a demo". Darken to ≈ #3a807e (4.6:1)
and hover ≈ #2f6d6b. See `ACCESSIBILITY-AUDIT.md` A1 for all token fixes.

**C2 (O) — Text over the ribbon.** The fixed four-colour background shows through translucent sections and sits under hero leads,
section intros, contact details and the logo-strip caption (`ACCESSIBILITY-AUDIT.md` B1, screenshots listed there). The ribbon's saturated orange
(#D77A29) and pink (#D24A4F) are close in luminance to the grey and orange text placed on them.
Recommendation (S): keep the ribbon as the signature, but (a) restrict it to the hero's right-hand art zone and to section dividers,
(b) give every text block an opaque surface, or (c) desaturate/lighten the bands behind text by ≥ 60 %.

**C3 (O) — Two greens and a teal.** `--c-green #48a09e` (buttons), `--c-teal #0ea09e` (3 uses), `--c-teal-light` (0 uses) and the brand-rule
`#48A09E` overlap. Remove unused tokens; keep one interactive green.

**C4 (O) — 49 hard-coded hex values** in CSS modules outside the token file (e.g. `#e2f5f4`, `#087b79`, `#c4bcb4`, `#fdeedd`, `#fbe1c4`, `#d2ecdb`,
`#b6dfc3`, `#c9e5e4` in `home.module.css`, `art.module.css`, `ui.module.css`). These are tints of the palette that should be tokens.

**C5 (S) — Orange and green both signal "action".** Orange is used for links, eyebrows, "Take the product tour →", active nav, focus rings; green for
buttons. That is two accent colours competing for "clickable". Either make links green too, or make buttons ink/orange. One action colour reads more enterprise.

## Spacing and layout

| Measure | Value |
|---|---|
| Content column | `--w-page` 1200px, gutters `max(20px, safe-area)`; full-bleed sections up to 1440/1560px |
| Section padding (home, desktop) | hero 104/40px, then 48/48px for 11 sections |
| Card grid gaps | 2–28px depending on component; no spacing token |
| Header | 64px bar, fixed, 2px four-colour rule |
| In-page nav (`InPageNav.tsx`) | 230px sticky card at left on features and industry pages |

**L1 (O) — No spacing tokens.** Paddings and gaps are literal px/rem values in each module. Define an 8-based scale (4, 8, 12, 16, 24, 32, 48, 64, 96).

**L2 (S) — Vertical rhythm is tight for an enterprise page.** 48px top/bottom per section at 1440 (96px between section contents) makes the 9,117px home page read
as one continuous scroll; competitors use 96–128px per section on desktop. The home page has **13 H2 sections**, which also contributes to length.

**L3 (O) — Primary buttons come in four sizes**: header 40px (pad 0/18, 15px/600), home hero 48px (pad 0/24, 15.5px), page hero 46px (pad 0/22, 15px),
in-page nav 42px (pad 10/10, 14px). Radius is consistently 6px. Standardise on two sizes (default 44–48px, compact 40px).

**L4 (O) — Radius set is mostly coherent but not tokenised**: 8px (cards, 23 decls), 6px (buttons, 19), 12px (7), 10px, 4px, 3px, 2px, 14px, 999px.
Reduce to 4 / 8 / 12 / pill.

**L5 (O) — 15 distinct `box-shadow` recipes** in CSS (e.g. `0 30px 70px -36px rgba(49,49,49,.45), …`, `0 40px 90px -40px …`, `0 24px 60px -30px …`). Two or three
elevation tokens would cover them.

**L6 (S) — Feature/industry template rhythm.** Industry pages alternate "heading + one sentence + full-width screenshot" six times
(`manufacturing-erp-uae/desktop-1440-full.jpg`). With one-line copy and very large screenshots the page reads like a gallery without explanation;
see `UX-AND-ERP-AUDIT.md`.

## Components

| Component | Observation |
|---|---|
| Header | Clean, solid, 64px, good mega-menu grouping with notes per link (`_interactions/desktop-menu-*.jpg`). Products menu omits HR/Payroll, Projects and Manufacturing although the home page sells them (see UX). |
| Buttons | Consistent radius and weight; four heights; primary contrast fails (C1). Secondary is white with a 1px border — fine. |
| Cards | 8px radius, thin `--c-line` borders, numbered "01–04" eyebrows in light orange (#e4740a, 3.08:1 — fails). |
| Product screenshots | Real UI, high resolution (1,800–2,400px sources), framed in a "Drafted" blueprint border with a dimension-line caption. Distinctive and credible. The caption is 11.5px #8a8580 (fails contrast) and does not wrap (causes overflow at 360px — see `RESPONSIVE-AUDIT.md`). |
| Badges/chips | Peach pills with #c25f05 text (3.79:1 — fails). |
| Testimonials | Large metric "70%" in orange beside a quote; logos 92px grayscale. One testimonial's "name" field is "Managing Director" with no person name. |
| Logo strip | Grayscale at 65 % opacity, marquee — reads well but low contrast against the ribbon. |
| Icons | Inline SVG, consistent stroke style in the numbers grid; WhatsApp bubble is the only filled, saturated icon. |
| Footer | Well organised (Platform / Industries / Company / For customers), but very small type (≈15px, 19px-tall links) and no address or legal entity line. |
| Focus ring | 2px orange outline, offset 3px, on everything — consistent and visible. |

## Recommended measurable corrections (summary)

1. Tokens: colours (contrast-safe), type scale (7 steps), spacing scale (8-based), radius (4), elevation (3) in `site.css`; replace literals module by module.
2. One H2 size per breakpoint, one heading weight.
3. Two button sizes; one action colour.
4. Text never on the live ribbon; ribbon in art zones only.
5. Section padding 96px desktop / 56px mobile; fewer, more decisive home sections.
