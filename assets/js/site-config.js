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
    logo: "assets/brand/take1-logo.png", // path to SVG/PNG. Empty = neutral slot.
    logoWidth: 735,      // intrinsic size of the logo file (prevents layout shift)
    logoHeight: 363,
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
    siteUrl: "",         // e.g. "https://www.example.co.il" (used for canonical/OG)
    title: "הפקת סרטוני AI UGC לעסקים ואיקומרס | סרטוני פרסום לטיקטוק ואינסטגרם",
    description: "הפקה מלאה של סרטוני AI UGC מבוימים לחנויות איקומרס ומותגים: רעיון, תסריט בעברית, בימוי, עריכה, קריינות וכתוביות. בלי לשלוח מוצר, מוכן תוך 24–48 שעות."
  },

  /* PRICING (₪, VAT included). This file is public (it ships with the site):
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
  revisions: { free: 1, paidPrice: 99, maxPerVideo: 4 }, // ONE free revision per order; any other revision 99 ₪; max 4 per video
  packages: [
    { id: "single", name: "סרטון בודד",       videos: 1, featured: false, note: "כדי לנסות ולראות איך זה נראה",
      gets: ["תסריט מקורי אחד", "הוק וזווית אחת שנבנו למוצר"] },
    { id: "three",  name: "חבילת 3 סרטונים",  videos: 3, featured: false, note: "שלוש פתיחות שונות לאותו מוצר",
      gets: ["3 תסריטים מקוריים", "3 הוקים וזוויות שונות"] },
    { id: "five",   name: "חבילת 5 סרטונים",  videos: 5, featured: true,  note: "מספיק גרסאות כדי לבדוק מה עובד במודעות",
      gets: ["5 תסריטים מקוריים", "5 הוקים וזוויות שונות"] }
  ],

  /* Market comparison: what one UGC video from an Israeli creator typically costs.
     Sources (shown on the site): Mintz Digital price review, checked Nov 2026; Dipy price list.
     Update these if you cite newer sources. */
  market: { creatorMin: 350, creatorMax: 2500 },

  /* Hero: optional real footage for the main frame (muted, looping, 9:16). */
  hero: { video: "", webm: "", poster: "" },
  /* "Every video includes", shown in three groups under the packages. Keep items short (one line). */
  packageIncludes: [
    { title: "רעיון ותסריט", icon: "idea", items: ["מחקר מוצר וקהל", "הוק ותסריט מקוריים בעברית", "אתם מאשרים לפני ההפקה"] },
    { title: "הפקה ועריכה", icon: "film", items: ["בימוי כל סצנה, בלי תבניות", "עריכה, מוזיקה וכתוביות", "קריינות בעברית"] },
    { title: "מסירה וזכויות", icon: "box", items: ["MP4 אנכי 9:16, מוכן להעלאה", "תוך 24–48 שעות מאישור התסריט", "שימוש ללא הגבלת זמן, גם במודעות", "תיקון אחד בחינם בכל הזמנה"] }
  ],
  /* Showreel. Add real work here.
     src: MP4 path/URL (H.264, ≤ ~3MB), webm: optional, poster: WebP/AVIF image.
     concept: true → labeled "דוגמת קונספט" (required for anything that isn't real client work).
     Items without src render as a frame marked "בהכנה". */
  showreel: [
    // hook: the opening line, shown as a caption on the frame while there is no video yet
    // art: built-in product illustration shown until a real video/poster exists (serum, box, lamp, charger, shaker, jar)
    { title: "שגרת בוקר עם סרום פנים", category: "Beauty & Skincare",    type: "הדגמת מוצר", length: "00:30", art: "serum", hook: ["שלושה שבועות", "עם הסרום הזה"], src: "", webm: "", poster: "", concept: true },
    { title: "פתיחת קופסה ראשונה",     category: "Unboxing",              type: "Unboxing",    length: "00:15", art: "box", hook: ["לא ציפיתי", "למה שיש בפנים"], src: "", webm: "", poster: "", concept: true },
    { title: "מנורת לילה לחדר השינה",  category: "Home & Lifestyle",      type: "Lifestyle",   length: "00:30", art: "lamp", hook: ["החדר שלי", "בעשר בלילה"], src: "", webm: "", poster: "", concept: true },
    { title: "מטען אלחוטי לרכב",        category: "Gadgets",               type: "פתרון לבעיה", length: "00:15", art: "charger", hook: ["נמאס מכבלים", "על הדשבורד?"], src: "", webm: "", poster: "", concept: true },
    { title: "בקבוק שייקר לאימון",      category: "Health & Fitness",      type: "הוק מהיר",    length: "00:15", art: "shaker", hook: ["בלי גושים", "גם אחרי שעה"], src: "", webm: "", poster: "", concept: true },
    { title: "איך משתמשים ב-3 צעדים",   category: "Product Demonstration", type: "מדריך שימוש", length: "00:60", art: "jar", hook: ["שלושה צעדים", "וזה מוכן"], src: "", webm: "", poster: "", concept: true }
  ]
};
