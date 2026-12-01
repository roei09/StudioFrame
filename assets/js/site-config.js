/* =====================================================================
   SITE CONFIG — the one file to edit when the brand is ready.
   Everything here is read by main.js. Empty values hide their UI
   (e.g. no price → price column hidden; no WhatsApp number → WhatsApp
   buttons fall back to the contact form).
   Colors and fonts live as CSS variables in assets/css/styles.css (:root).
   ===================================================================== */
window.SITE_CONFIG = {
  brand: {
    name: "TAKE1",       // Empty = no name shown anywhere.
    logo: "assets/brand/take1-logo-sm.webp", // path to SVG/PNG. Empty = neutral slot.
    logoWidth: 324,      // intrinsic size of the logo file (prevents layout shift)
    logoHeight: 160,
    logoAlt: "TAKE1 – AI UGC Production"
  },

  contact: {
    whatsapp: "",        // international format, digits only, e.g. "9725XXXXXXXX"
    email: "",           // e.g. "hello@example.com"
    phone: ""            // display phone, optional
  },

  /* Legal pages (privacy.html, accessibility.html, terms.html) read these.
     Empty values show a highlighted "to fill" marker on those pages. */
  legal: {
    ownerName: "",       // full legal name of the business owner / company
    businessId: "",      // ת"ז עוסק / ח.פ.
    address: "",         // business address for official notices
    accessibilityContact: "", // name of the accessibility coordinator (usually the owner)
    updated: "30.11.2026"     // date the policies were last updated
  },

  social: {              // full URLs; empty ones are not rendered
    instagram: "",
    tiktok: "",
    facebook: ""
  },

  seo: {
    siteUrl: "https://studioframe.roeimizrahi-research.workers.dev",         // e.g. "https://www.example.co.il" (used for canonical/OG)
    title: "סרטוני AI UGC לעסקים ואיקומרס, בעברית | TAKE1",
    description: "הפקה מלאה של סרטוני AI UGC מבוימים לחנויות איקומרס ומותגים: רעיון, תסריט בעברית, בימוי, עריכה, קריינות וכתוביות. בלי לשלוח מוצר, מוכן תוך 24–48 שעות."
  },

  /* PRICING (₪, VAT included). If you change the single-video prices, also update the "Offer" prices in the JSON-LD block in index.html. This file is public (it ships with the site):
     never put costs or margins here. The pricing rationale lives in private/pricing-notes.md,
     which is not uploaded. The "instead of" price on a package is always
     videos × the single-video price of the same length. */
  currency: "₪",
  vatIncluded: true,
  defaultLength: 15,
  prices: {
    15: { 1: 199, 3: 499,  5: 749 },
    30: { 1: 299, 3: 749,  5: 1149 },
    60: { 1: 499, 3: 1290, 5: 2090 }
  },
  revisions: { free: 1, paidPrice: 99, maxPerVideo: 4, freeValueShare: 0.8 }, // ONE free revision per order; any other revision 99 ₪; max 4 per video.
  // freeValueShare: the free revision is shown as worth this share of the single-video price of the selected length (0.8 = 80%).
  packages: [
    { id: "single", name: "סרטון בודד",       videos: 1, featured: false, note: "כדי לנסות ולראות איך זה נראה",
      gets: ["תסריט מקורי אחד", "הוק וזווית אחת שנבנו למוצר"] },
    { id: "three",  name: "חבילת 3 סרטונים",  videos: 3, featured: false, note: "שלוש פתיחות שונות לאותו מוצר",
      gets: ["3 תסריטים מקוריים", "3 הוקים וזוויות שונות"] },
    { id: "five",   name: "חבילת 5 סרטונים",  videos: 5, featured: true,  note: "מספיק גרסאות כדי לבדוק מה עובד במודעות",
      gets: ["5 תסריטים מקוריים", "5 הוקים וזוויות שונות"] }
  ],

  /* Client testimonials. ONLY real ones, with the client's permission. The section stays hidden while empty.
     Example: { quote: "…", name: "דנה", business: "חנות הדוגמה", link: "https://…" }   (link optional) */
  testimonials: [],
  /* Market comparison: what one UGC video from an Israeli creator typically costs.
     Sources (shown on the site): Mintz Digital price review, checked Nov 2026; Dipy price list.
     Update these if you cite newer sources. */
  market: { creatorMin: 350, creatorMax: 2500 },

  /* Hero: the three frames on the home page play short silent clips of real work. They live directly in
     index.html (assets/media/hero-main / hero-back / hero-side .mp4 + .webp poster). To swap a clip, replace those
     files (vertical 9:16, no audio, ~8–10s, under ~0.7MB) and keep the same names. */
  /* "Every video includes", shown in three groups under the packages. Keep items short (one line). */
  packageIncludes: [
    { title: "רעיון ותסריט", icon: "idea", items: ["מחקר מוצר וקהל", "הוק ותסריט מקוריים בעברית", "אתם מאשרים לפני ההפקה"] },
    { title: "הפקה ועריכה", icon: "film", items: ["בימוי כל סצנה, בלי תבניות", "עריכה, מוזיקה וכתוביות", "קריינות בעברית"] },
    { title: "מסירה וזכויות", icon: "box", items: ["MP4 אנכי 9:16, מוכן להעלאה", "תוך 24–48 שעות מאישור התסריט", "שימוש ללא הגבלת זמן, גם במודעות"] }
  ],
  /* Showreel (portfolio). To add a real video, copy one entry and fill in:
       title     – short name shown under the card
       category  – used for the filter buttons (new categories appear automatically)
       type      – small tag under the title, e.g. "תגובה ראשונה" (never the same word as the category)
       length    – shown on the frame, e.g. "00:30"
       src       – vertical 9:16 MP4 (H.264), ideally under ~3MB, e.g. "assets/media/serum-30s.mp4"
       webm      – optional smaller WebM version
       poster    – first-frame image (WebP/JPG, 9:16, ~720x1280), loaded only when the card nears the screen
       concept   – true ONLY for samples you made yourself (shows "דוגמת קונספט"); false for real client work
     Cards with a video get play, sound and "enlarged view" buttons; on desktop they preview on hover.
     Entries without src stay as designed opening frames (no fake videos). */
  showreel: [
    // hook: the opening line, shown as a caption on the frame while there is no video yet
    // art: built-in product illustration shown until a real video/poster exists (serum, box, lamp, charger, shaker, jar)
    { title: "שואב שחורים לפנים: לפני ואחרי", category: "טיפוח וביוטי", type: "לפני ואחרי", length: "00:21", src: "assets/media/work-01.mp4", poster: "assets/media/work-01.webp", concept: false },
    { title: "מכשיר לניקוי נקבוביות: הדגמה", category: "טיפוח וביוטי", type: "הדגמת מוצר", length: "00:15", src: "assets/media/work-02.mp4", poster: "assets/media/work-02.webp", concept: false },
    { title: "שגרת בוקר עם סרום פנים", category: "טיפוח וביוטי",      type: "שגרת שימוש",  length: "00:30", art: "serum", hook: ["שלושה שבועות", "עם הסרום הזה"], src: "", webm: "", poster: "", concept: true },
    { title: "פתיחת קופסה ראשונה",     category: "פתיחת קופסה",       type: "תגובה ראשונה", length: "00:15", art: "box", hook: ["לא ציפיתי", "למה שיש בפנים"], src: "", webm: "", poster: "", concept: true },
    { title: "מנורת לילה לחדר השינה",  category: "בית ולייף סטייל",   type: "שגרת ערב",    length: "00:30", art: "lamp", hook: ["החדר שלי", "בעשר בלילה"], src: "", webm: "", poster: "", concept: true },
    { title: "מטען אלחוטי לרכב",        category: "גאדג'טים",          type: "פתרון לבעיה", length: "00:15", art: "charger", hook: ["נמאס מכבלים", "על הדשבורד?"], src: "", webm: "", poster: "", concept: true },
    { title: "בקבוק שייקר לאימון",      category: "כושר ובריאות",      type: "הוק מהיר",    length: "00:15", art: "shaker", hook: ["בלי גושים", "גם אחרי שעה"], src: "", webm: "", poster: "", concept: true },
    { title: "איך משתמשים ב-3 צעדים",   category: "הדגמת מוצר",        type: "מדריך שימוש", length: "01:00", art: "jar", hook: ["שלושה צעדים", "וזה מוכן"], src: "", webm: "", poster: "", concept: true }
  ]
};
