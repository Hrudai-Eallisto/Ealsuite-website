# SPEC — EalSuite "One Ledger" (20 s)

GOAL:    A UAE business owner feels "my scattered paperwork becomes one live system" and books a demo.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps (9:16 and 1:1 reframes later)
TIME:    20 s x 30 = 600 frames. Grid 120 BPM = 15 frames a beat, 2 s a bar.
LOOK:    Act 1 ground charcoal #313131, fragments in greys (#e6e6e6 paper, #8a8a8a ink), no colour.
         Acts 2–4 ground white #ffffff / app grey #eef1f4. Ink #0b0b0c. Accents: orange #E4740A
         (action, one per shot), teal #0EA09E (money in / done). App's own status colours kept
         (blue MTD pill #1a73e8, green chip, red chip).
         Display: IBM Plex Sans 700, hero words 150–170 px, -2% tracking. Body Plex Sans 500 at 26–34 px.
         Wordmark Raleway 700. Arabic: IBM Plex Sans Arabic 700.
         Shadows: 0 18px 40px rgba(16,24,40,.12). No glow, no gradients beyond a 6% vignette in Act 1.
OBJECTS: notification toast, Excel sheet, Emirates NBD cheque, sticky note, chat bubble, stock clipboard
         → ledger rows; real EalSuite dashboard screenshot; rebuilt Cash In / Cash Out cards and Cash Flow
         chart with the screenshot's labels and values; Quote → Sales order → Delivery note → Tax invoice;
         the bilingual tax invoice (AED 18,375.00); the Blender 3D mark + Raleway wordmark.
MOTION:  enter expo.out / power4.out; camera power2.inOut; exits power3.in, 40–50% shorter than entries.
         Stagger letters 2 f, rows 2 f, words 3 f. Motion blur on (render-time).
SHOTS:
  chaos    f0–150    fragments slam in on half-beats; "5 apps." / "3 spreadsheets." / "0 clarity.";
                     push + freeze + white breath (f84–90); teal then orange chevron slash (f90–102),
                     iris to white from the vertex; fragments land as six ledger rows; "One ledger."
  dash     f150–270  real dashboard settles; push into Cash In; match cut to rebuilt card, AED 0→1.24M,
                     +33.7% chip; whip to Cash Out AED 892.4K; line "Cash flow, live."
  modules  f270–330  Cash Flow chart bars grow on the beat, net line draws; slot word rolls
                     Sales → Purchase → Inventory → Accounting → HRM → Projects → everything.
  journey  f330–435  four documents light up on beats along a teal line; Tax invoice becomes the hero,
                     flips to Arabic; "VAT-ready." ; invoice paper grows into the white world.
  resolve  f435–600  3D mark assembles (video), wordmark letters in, tagline, CTA held 2 s.
BANNED:  dark void with small floating things; glow/flares/particles; purple/blue gradients; glass cards;
         everything centred; fade-and-slide-up on every element; titles drifting after landing;
         product screenshot tilted in 3D; logo docked in a corner; three cards in a row.
QA:      f45 (chaos dense), f95 (slash), f140 (ledger rows), f215 (Cash In counted), f320 (slot landed),
         f400 (Arabic invoice), f560 (end card) — and every scene seam ±6 f.
