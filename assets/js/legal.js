/* Fills the legal pages from SITE_CONFIG. Missing values show a visible "to fill" marker. */
(() => {
  const C = window.SITE_CONFIG || {};
  const brand = C.brand || {}, contact = C.contact || {}, legal = C.legal || {};
  const values = {
    brandName: brand.name,
    ownerName: legal.ownerName,
    businessId: legal.businessId,
    address: legal.address,
    accessibilityContact: legal.accessibilityContact || legal.ownerName,
    email: contact.email,
    phone: contact.phone,
    updated: legal.updated
  };
  const labels = { ownerName: "שם בעל העסק", businessId: "מספר עוסק / ח.פ.", address: "כתובת", accessibilityContact: "רכז/ת נגישות",
    email: "כתובת אימייל", phone: "טלפון", updated: "תאריך עדכון", brandName: "שם העסק" };

  const missing = new Set();
  document.querySelectorAll("[data-legal]").forEach((el) => {
    const key = el.dataset.legal, v = values[key];
    if (v) {
      if (key === "email") el.innerHTML = `<a href="mailto:${encodeURI(v)}" dir="ltr">${v.replace(/[<>&"]/g, "")}</a>`;
      else if (key === "phone") el.innerHTML = `<a href="tel:${v.replace(/[^\d+]/g, "")}" dir="ltr">${v.replace(/[<>&"]/g, "")}</a>`;
      else el.textContent = v;
    } else if (key === "email") {
      // No email yet: point to a channel that works today
      el.innerHTML = `<a href="index.html#lead">טופס יצירת הקשר באתר</a>`;
      missing.add(labels[key]);
    } else {
      // Not filled yet (business registration pending): honest neutral text for visitors,
      // and a clear marker for the owner (class + data attribute + console list).
      el.textContent = "(יעודכן עם השלמת רישום העסק)";
      el.classList.add("to-fill");
      el.dataset.missing = labels[key] || key;
      missing.add(labels[key] || key);
    }
  });

  if (missing.size) console.info("TAKE1 – details to fill in site-config.js (legal / contact):", [...missing].join(", "));
  const logo = document.querySelector("[data-brand]");
  if (logo && brand.logo) {
    const img = document.createElement("img");
    img.src = brand.logo; img.alt = brand.logoAlt || brand.name || "";
    if (brand.logoWidth) img.width = brand.logoWidth;
    if (brand.logoHeight) img.height = brand.logoHeight;
    logo.replaceChildren(img);
  }
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
