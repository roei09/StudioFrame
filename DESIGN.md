# DESIGN.md — art direction (Phase 1)

## Concept: "The monitor"
The visitor is standing behind the director at the monitor. The studio's value is **direction and control**, so the site borrows the director's monitor, not the phone: bare 9:16 frames with viewfinder corner marks and safe-area guides, durations shown as real timecode, and light used the way a cinematographer uses it, as one key light that decides what you look at.
Every structural device carries real information: corner marks mean "a directed frame", timecode is the actual video length, the lit column is the recommendation.

## Color (CSS variables, one accent)
| Token | Hex | Role |
|---|---|---|
| `--void` | `#050607` | Page background, deep black (client-pinned) |
| `--graphite` | `#14171B` | Raised planes, section depth |
| `--charcoal` | `#252A31` | Lines, frame borders, inactive UI |
| `--paper` | `#ECEEF0` | Primary text; background of the one light section |
| `--silver` | `#98A0A9` | Secondary text, captions, metadata |
| `--key` | `#7CC8FF` | Key light: primary CTA, focus ring, lit states, light sources. Never body text, never icons, never decorative neon. |

Light is built from `--key` at low opacity in radial gradients (≤ 14% alpha) plus a fine film-grain texture. One light source per section, its position shifting from section to section, so scrolling feels like walking through a set.

## Type
- **Display: Karantina** (Hebrew + Latin, condensed). Tall, narrow letters echo the vertical frame and read like campaign posters. Used for H1/H2 and large numerals only, weights 700 and 400.
- **Text: IBM Plex Sans Hebrew** (Hebrew + Latin). Precise and technical without being cold. Body 400, UI 500, emphasis 600.
- Fonts are defined once (`--font-display`, `--font-text`) so they can be swapped.
- Scale (classical, rem at 16px): 0.875 · 1 · 1.125 · 1.3125 · 1.5 · 2.25 · 3 · 4.5 · display `clamp(4.5rem, 12vw, 11rem)`.
- Body 1.125rem / 1.65, measure ≤ 62ch. Numerals use `font-variant-numeric: tabular-nums` (no monospace labels).
- No all-caps labels, no eyebrow above every heading, no single accented word in a headline. Latin words inside Hebrew are wrapped in `<bdi>`.

## Layout
RTL; content is **right-aligned**, nothing centered except the final CTA. 12-column grid, max 1320px, 24px gutters (16px on mobile). Generous vertical rhythm: sections are 128–176px apart on desktop, 88px on mobile.
Each section gets its own composition (client: no near-identical sections):

```
HERO (desktop)  — headline on the right, frames stacked at depth on the left
┌─────────────────────────────────────────────────────────────────┐
│ [CTA]        מחירים  יתרונות  עבודות  איך זה עובד        [לוגו] │
│  ┌──┐                                                           │
│  │  │┌────┐            סרטוני UGC                               │
│  │  ││ ⌜⌝ │┌──┐        שמרגישים אמיתיים.                         │
│  └──┘│ ⌞⌟ ││  │       נוצרים אחרת.                               │
│      └────┘└──┘       טקסט משלים (≤ 3 שורות)                     │
│   00:15 00:30 00:60   [צפו בעבודות]  [אני רוצה סרטון לעסק שלי]   │
│                       24–48 שעות · בלי משלוח מוצר · בימוי אישי  │
└─────────────────────────────────────────────────────────────────┘
HERO (mobile) — headline full width, then 3 overlapping frames ~55vh,
                sticky bottom bar: [וואטסאפ] [אני רוצה סרטון]

SHOWREEL — horizontal scroll-snap strip of 9:16 frames; category filter.
           Mobile: one frame per screen width, swipe like Reels.
  [הכל] [Beauty] [Home] [Gadgets] ...
  ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌─
  │ ▶ │ │   │ │   │ │   │ │      ← play/pause, mute, title, category, type
  └───┘ └───┘ └───┘ └───┘ └─

SERVICES — a to-scale timeline ruler (runs right→left, reading direction)
  60s                          30s          15s          0s
   |                            |            |============|  Stop the scroll
   |                            |=========================|  Build desire
   |==========================================================|  Convert attention
  Each row expands to show its uses and a frame with that pace.

WHY US — the one light section (paper background, void type), editorial:
  huge numerals alternate sides, text blocks of different widths.

PROCESS — real sequence → sticky heading on the right, 4 steps on the left,
  a thin progress line that fills as you scroll; each step has its own visual
  (photo/link → script page → scene frames → finished 9:16 with timecode).

COMPARISON — three columns; ours is "lit" by the key light, the other two
  sit in shadow (lower contrast). No costs stated as fact.

PRICING — a production-house rate sheet, not 4 cards:
  חבילה        מחיר     לסרטון     [CTA → WhatsApp with package name]
  1 סרטון       —         —
  3 סרטונים     —         —
  5 סרטונים     —         —    ← recommended row is lit
  (10-pack removed at client request, 2026-11-30)
  "כלול בכל חבילה" listed once beside the sheet.
  Prices are not shown yet (client decision): the sheet shows package size + CTA,
  and the price/per-video columns appear only when prices are set in config.

FAQ — sticky title right, accordion left (native <details>).
FINAL CTA — centered, darkest point of the page with the strongest light,
  short form + WhatsApp.
```

## Motion (owner: Emil Kowalski's design-engineering rules)
- **The one orchestrated moment:** hero load. Headline lines revealed with a clip-path mask, frames settle into depth with a short stagger. Under 900ms total, no scroll-jacking.
- Scroll: the process progress line, and a one-time clip reveal on section headings. No fade-up on every block.
- Response to action: buttons `scale(0.97)` on press; frames lift slightly on hover (pointer devices only); accordion and filters animate the change itself.
- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`; UI ≤ 300ms; only transform/opacity/clip-path; `prefers-reduced-motion` turns it all off; mobile drops parallax.

## Brand slots
Logo slot is a neutral outlined frame marker with no text and no symbol. It reads as an empty slot, never as a logo. Business name falls back to nothing (titles describe the service). Everything comes from `site-config.js`.

## Review against the brief (second pass): what changed and why
1. **Black + one bright accent** is a known AI default, but the client pinned it, so it stays. Changed how the accent behaves: it's *light*, not ink. It's never used for text or icons, only as light sources, the lit recommendation and the primary action. That keeps it from reading as "neon on black".
2. **Hero "floating phone mockups"** is what every UGC agency does. Replaced with bare frames carrying viewfinder marks and timecode. That shows *direction*, the actual selling point, instead of "an app on a phone".
3. **Services as 3 cards with icons**: replaced with a to-scale timeline ruler, where the length difference *is* the information.
4. **Pricing as 4 identical cards** is the SaaS kit. Replaced with a rate sheet listing the per-video price, with the shared inclusions listed once (less repetition, clearer value of larger packs).
5. **Numbered "01–04" in Why Us** isn't a sequence. The client asked for big numbers, so the brief wins. To keep it from looking like template chrome, it moves to the single light, editorial section.
6. **Font:** Heebo/Assistant/Rubik are the default Hebrew picks. Replaced with Karantina + IBM Plex Sans Hebrew, chosen for the vertical-frame idea.

## Client revisions (2026-11-30)
- "Too black" → "lighter": dark base lifted to slate (`--void #1A212B`, `--graphite #242C37`), brighter hero light. Tried a mostly-light site; client preferred the mixed version. Final: dark tones lifted one more even step (`--void #222A36`, `--graphite #2C3542`, `--dark-alt #28313E` for Services and Comparison), four light sections (Why us, Transparency, Pricing, FAQ).
- Header: nav links centered in a pill, logo slot right, CTA left (3-column grid).
- Trust: new "בלי אותיות קטנות" section (included / priced separately / terms / AI disclosure), "what happens next" steps beside the form, FAQ on AI labeling.

- **Palette v3 (current, supersedes the color table above):** client found the blue-grey dull and the ice blue wrong → electric purple accent on a violet-ink base. Dark: `--void #1E1A2E`, `--graphite #29233D`, `--dark-alt #231E36`, `--charcoal #433B5E`, text `--paper #F7F6FB` / `--silver #CBC6DB`. Accent: `--key #9B7CFF` on dark, `--key-ink #5B3BE0` on light. Light sections: `--light-bg #F4F2FA`, ink `#17132A`, muted `#544E6B`. All text ≥ 5:1 contrast. Comparison page of rejected options: `design/palettes.html`.

- **v4 (current): all light.** Client didn't want dark sections at all. `<body class="theme-light">` remaps the tokens site-wide; page base `#FAF9FD`, the four former light sections `#F4F2FA` for rhythm. Purple (`#5B3BE0`) only in buttons, highlights and glows. Video frames and the controls on them stay dark: they're footage, and they pop on the light page.

- **v5 (current): "Cool and Collected" palette from a client reference image**, on the all-light structure. `#003135` text, `#024950` primary buttons and accent text, `#0FA4AF` glows/bars/tints, `#AFDDE5` thinned to `#E6F4F6` section backgrounds (page `#F4FAFB`), `#964734` rust for the recommended tag/pick, featured count and live dots. Purple retired. All text ≥ 6.4:1.

- **v6 (current): "Periwinkle stage"** from a second client reference: palette AND layout style, not copied content.
  - Palette: `#3D52A0` indigo (buttons, accent text), `#7091E6` periwinkle (glows, bars, numerals), `#8697C4` / `#ADBBDA` (lines, fields), `#EDE8F5` lavender sections, page `#F6F4FB`, text `#1B2147`.
  - Type: Karantina retired. Display is IBM Plex Sans Hebrew 200 (thin, giant, tight tracking); sub-heads 300.
  - Hero: giant thin "סרטוני UGC", lede + CTAs in one row, then a wide stage of white stepped pedestals with floating items on them (two 9:16 frames, product-photo card, approved-script card, Hebrew voice-over chip, 9:16 format card, two small gems). One entrance: pedestals rise, cards settle.

- **v6 rejected → back to v4 (current, 2026-11-30):** client preferred the v4 design (Karantina headlines, director's-monitor hero, all-light) in purple over both the teal palette and the periwinkle "stage" redesign. v5 and v6 notes above are history only. The thin Plex 200/300 font files remain in `assets/fonts` but are unused.

- **"Fuller" pass (client: too empty):** tighter section spacing; Why-us as 4 cards; benefits band under the hero (24–48h, 9:16, Hebrew, 0 products to ship, platforms); two detail chips on the hero frames; colorful purple/pink/peach/teal "footage" gradients in hero and showreel; final CTA as a purple gradient panel (white text ≥ 5.3:1) holding the white form card.

- **"Richer" pass (client: more visuals, denser, more color and motion):** hand-drawn SVG product illustrations inside every frame (serum, box, lamp, charger, shaker, jar; `art` field in config, replaced automatically by a `poster`/video), feed-style UI (like/comment/share icons, @handle) on frames, wrap widened to 1440px and type scaled up, solid purple benefits band, purple-tinted showreel and process backgrounds, accent bar on Why cards, staggered card entrances per group, subtle pointer parallax on the hero (mouse only, off under reduced motion).

- **Client revisions:** closing section back to the light layout (purple panel removed); hero pointer parallax removed (client disliked frames following the mouse).
- **Voice (client: copy felt AI-written):** first person singular, masculine ("אני כותב", "אחזור אליכם"), as in the owner's own notes; readers addressed as "אתם". Plain, concrete sentences. Avoid: "לא X. Y." slogans, triads of "בלי…", English labels (Stop The Scroll, Done-For-You), self-awarded badges ("הבחירה המומלצת"). Be explicit about what doesn't exist yet (no client work, concept samples) and what isn't promised (results).

## Notes for later passes
- Number ranges in Hebrew text (e.g. 24–48) flip in RTL; always wrap as `<bdi dir="ltr">24–48</bdi>`.
- Video files: MP4 (H.264) + WebM, ≤ 2.5MB each for previews, poster WebP/AVIF, `preload="none"` outside the hero.
- Keep the light section to exactly one.
