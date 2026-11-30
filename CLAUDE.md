# Project rules — UGC AI video studio website

Marketing site for an AI-made UGC video service. Product facts and client constraints: `PRODUCT.md` (from the full client brief; older notes in `../תדמית.txt`). Art direction: `DESIGN.md`. Preview: `tools/serve.ps1` → http://localhost:5173.
Language: Hebrew, `dir="rtl"`, `lang="he"`. Surface mode: **Persuade** (landing page that sells packages and drives contact).

## Stack
- Node.js and Git are not installed on this machine. Default stack: **static HTML + CSS + vanilla JS**, no build step, no frameworks.
- React/Next.js only if the user decides to install Node; then install Vercel `react-best-practices` too.
- No libraries unless a concrete need can't be met with platform features (CSS transitions, `@starting-style`, View Transitions, IntersectionObserver). Each library needs a stated reason.
- Fonts: self-host or Google Fonts with `display=swap`; must support Hebrew well.

## Skills: who owns what (one owner per concern)
| Phase | Owner skill | Others' role |
|---|---|---|
| 1. Direction: palette, type, layout, tokens | `frontend-design` (token plan + ASCII wireframes + review-against-brief pass) | Result is written to `DESIGN.md` so Impeccable reads it later |
| 2. Build | frontend-design principles + Impeccable `craft-floor` rules | — |
| 3. Motion & interaction | `emil-design-eng` (+ `animate`, `choreograph`, `animation-performance` when relevant) | Impeccable `animate`/`delight`/`overdrive` are **not** used, to avoid two motion systems |
| 4. Visual critique & fixes | `impeccable` `critique` → `polish` / `layout` / `typeset` / `distill` | — |
| 5. QA audit | `web-design-guidelines` (compliance, a11y, forms, responsive) | Impeccable `audit` only as a secondary pass, not a second rulebook |

User-only (slash) skills, not auto-run: `/review-animations`, `/pick-ui-library`. On-demand: `gestures`, `find-animation-opportunities`, `improve-animations`, `remove-animations`, `animation-vocabulary`.

## Resolved conflicts
- **"Cinematic" vs. restraint.** frontend-design and Emil both reject scattered motion. Cinematic = one orchestrated hero moment (video-led, since the product *is* video) plus motion that responds to user action. No fade-up-on-scroll on every section, no hover animation on every card.
- **The brief wins** over any skill's taste warning (all three design skills say so). Hebrew/RTL, vertical 9:16 video, and the real package prices are fixed.
- **Generic-AI tells to avoid** (frontend-design + Impeccable): cream+terracotta, black+acid-green, identical rounded SaaS cards, ALL-CAPS eyebrows, `01/02/03` markers unless it's a real sequence, `→` on every button, single-word accent in headlines.
- **Motion numbers** (Emil): UI ≤ 300ms (modals/drawers ≤ 500ms); `ease-out` family, custom `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`; never `ease-in` for UI, never `scale(0)`, never `transition: all`; buttons `scale(0.97)` on `:active`; no animation on keyboard-triggered actions; animate only `transform`/`opacity`/`clip-path`/`filter`.
- **`prefers-reduced-motion`** is always honored; autoplay video is muted, has poster, and pauses under reduced motion.
- **Impeccable launcher** (`scripts/impeccable.cmd`) downloads a binary on first run → only run with the user's approval; otherwise follow its "Launcher unavailable" path (read PRODUCT.md/DESIGN.md and `reference/craft-floor.md` directly).
- **Impeccable live mode** is not used (it can spawn an agent with permissions bypassed).

## Performance budget
- LCP < 2.5s on mobile; hero video: poster first, lazy/`preload="metadata"`, compressed MP4/WebM, no video heavier than needed.
- No layout shift: width/height or `aspect-ratio` on all media.
- JS kept small and deferred; site must be usable without JS.

## Definition of done (nothing is "done" untested)
- Checked in the built-in browser at 375, 768 and 1440 px, light screenshots reviewed.
- Keyboard-only pass, visible focus, RTL correct, contrast AA, reduced motion on/off.
- Forms: labels, validation messages, success state tested.
- After first build: run Phase 4 critique and actually fix findings, then Phase 5 audit.
- Never edit files under `.claude/skills/`.
