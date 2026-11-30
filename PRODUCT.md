# PRODUCT.md

## What it is
Done-for-you production of AI UGC video ads (vertical 9:16) for e-commerce stores, dropshippers, brands, campaign managers and agencies, for TikTok, Instagram Reels and Meta ads.
The client sends a product photo or link; the studio does research, hook, Hebrew script, scene direction, editing, Hebrew voice-over, music and dynamic captions, and delivers in 24–48 hours. No physical product needed. Multiple creative variations per product for A/B testing.

**Core message:** the advantage is not "AI". It's direction, creative thinking, control over the result, editing and full service. AI service that feels human, trustworthy, crafted.

## Surface
One-page Hebrew RTL marketing site, extendable to more pages. Impeccable mode: **Persuade**.
Sections, in order: Hero · Showreel · Services · Why us · Process · Comparison · Pricing · FAQ · Final CTA.
Conversion paths: WhatsApp (prefilled per package), lead form, "see work".

## Audience
Israeli e-commerce owners and media buyers, mostly arriving on **mobile** from Instagram/TikTok ads. Skeptical of "AI" quality; care about speed, cost, and whether it looks real.

## Hard constraints (from the client)
- **Update 2026-11-30:** the client supplied their own brand, TAKE1 (renamed from the earlier StudioFrame on 2026-11-30) (logo in `assets/brand/`, set in `site-config.js`). Original constraint, kept for reference: **No business name, no logo, no invented brand.** Neutral logo slot in header and footer, swappable SVG/image. Site must look complete without it.
- All brand data in one config file: name, logo, colors, contact, WhatsApp, email, socials, titles, prices/packages, video sources.
- No fake testimonials, results, client work, conversion stats, or unsourced competitor costs. Sample videos without real clients are labeled as concept samples.
- No invented prices or discounts; prices editable in config.
- Form must actually deliver leads (no fake success state).
- Never promise sales results or ad performance.
- Banned looks: generic SaaS template, repeated grey cards on black, heavy glassmorphism, neon/glow everywhere, generic icons, over-animation, near-identical section compositions, AI images without context.
- Targets: Lighthouse Performance / Accessibility / SEO ≥ 90, measured.
- SEO: service-focused titles (no brand), meta, OG, H1–H3 hierarchy, alt text, sitemap, robots, Schema.org, Hebrew keywords without stuffing.

## Decisions (confirmed by client, 2026-11-30)
- **Never name the AI tools used** (client's trade secret), on the site or in metadata.
- **Facts follow the new brief:** delivery 24–48h, 15/30/60s formats. One revision round per video (from older notes, not contradicted).
- **No prices shown for now.** Packages (1/3/5/10) are listed with "quote on request"; price fields exist in config, empty → UI hides the price column automatically.
- **Lead form → WhatsApp:** the form composes a prefilled WhatsApp message to the business number (real delivery, no backend). Package buttons do the same with the package name.
- **Art direction approved** (`DESIGN.md`, `design/style-tile.html`).

## Still open
- WhatsApp number, email, socials (config defaults are empty; WhatsApp CTAs need the number to work).
- Real sample videos: none yet → frames show labeled concept placeholders.
- Domain (for canonical, sitemap, OG URLs).
