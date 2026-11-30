/* Accessibility menu: text size, contrast, links, readable font, spacing, stop motion.
   Settings are applied to <html> as classes before first paint and remembered in
   localStorage on this device only (no cookies, nothing sent anywhere).
   Loaded in <head> without defer so saved settings apply before the page renders. */
(() => {
  const KEY = "a11y-settings";
  const root = document.documentElement;
  const SIZES = [1, 1.15, 1.3, 1.5];
  const TOGGLES = [
    { id: "contrast", label: "ניגודיות גבוהה", icon: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>' },
    { id: "links", label: "הדגשת קישורים", icon: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    { id: "font", label: "גופן קריא", icon: '<path d="M5 19 10.5 5h1L17 19M7.4 13.5h7.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' },
    { id: "spacing", label: "ריווח טקסט", icon: '<path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    { id: "still", label: "עצירת אנימציות", icon: '<rect x="6.5" y="5" width="3.5" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="3.5" height="14" rx="1" fill="currentColor"/>' },
    { id: "cursor", label: "סמן עכבר גדול", icon: '<path d="M6 3.5 18.5 12l-5.6 1.2 3.3 6.3-2.4 1.2-3.3-6.3L6 18.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>' }
  ];

  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { s = {}; }

  const apply = () => {
    const size = SIZES[s.size || 0] || 1;
    root.style.fontSize = size === 1 ? "" : size * 100 + "%";
    TOGGLES.forEach((t) => root.classList.toggle("a11y-" + t.id, !!s[t.id]));
    if (s.still) document.querySelectorAll("video").forEach((v) => { try { v.pause(); } catch (e) {} });
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  apply();

  const build = () => {
    const statement = "accessibility.html";
    const wrap = document.createElement("div");
    wrap.className = "a11y";
    wrap.innerHTML = `
      <button class="a11y-toggle" type="button" aria-expanded="false" aria-controls="a11y-panel">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.6" r="2" fill="currentColor"/><path d="M4.5 8.2c2.5.7 5 1 7.5 1s5-.3 7.5-1M12 9.2v4.6m0 0-3.2 6.7M12 13.8l3.2 6.7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span class="sr">תפריט נגישות</span>
      </button>
      <div class="a11y-panel" id="a11y-panel" role="region" aria-label="תפריט נגישות" hidden>
        <div class="a11y-head">
          <h2>נגישות</h2>
          <button class="a11y-close" type="button" aria-label="סגירת תפריט הנגישות"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button>
        </div>
        <div class="a11y-size" role="group" aria-label="גודל טקסט">
          <span class="a11y-size-label">גודל טקסט</span>
          <button type="button" data-size="-1" aria-label="הקטנת טקסט">א-</button>
          <output aria-live="polite" data-size-out>100%</output>
          <button type="button" data-size="1" aria-label="הגדלת טקסט">א+</button>
        </div>
        <div class="a11y-grid">
          ${TOGGLES.map((t) => `<button type="button" class="a11y-opt" data-opt="${t.id}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true">${t.icon}</svg><span>${t.label}</span></button>`).join("")}
        </div>
        <div class="a11y-foot">
          <button type="button" class="a11y-reset">איפוס הגדרות</button>
          <a href="${statement}">הצהרת נגישות</a>
        </div>
      </div>`;
    document.body.appendChild(wrap);

    const toggle = wrap.querySelector(".a11y-toggle");
    const panel = wrap.querySelector(".a11y-panel");
    const out = wrap.querySelector("[data-size-out]");
    const sync = () => {
      out.textContent = Math.round((SIZES[s.size || 0] || 1) * 100) + "%";
      wrap.querySelector('[data-size="-1"]').disabled = !(s.size > 0);
      wrap.querySelector('[data-size="1"]').disabled = (s.size || 0) >= SIZES.length - 1;
      wrap.querySelectorAll("[data-opt]").forEach((b) => b.setAttribute("aria-pressed", s[b.dataset.opt] ? "true" : "false"));
    };
    const setOpen = (open, restoreFocus) => {
      toggle.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      wrap.classList.toggle("is-open", open);
      if (open) panel.querySelector("button").focus();
      else if (restoreFocus) toggle.focus();
    };

    toggle.addEventListener("click", () => setOpen(panel.hidden));
    wrap.querySelector(".a11y-close").addEventListener("click", () => setOpen(false, true));
    wrap.querySelectorAll("[data-size]").forEach((b) => b.addEventListener("click", () => {
      s.size = Math.min(SIZES.length - 1, Math.max(0, (s.size || 0) + Number(b.dataset.size)));
      apply(); save(); sync();
    }));
    wrap.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => {
      s[b.dataset.opt] = !s[b.dataset.opt]; apply(); save(); sync();
    }));
    wrap.querySelector(".a11y-reset").addEventListener("click", () => { s = {}; apply(); save(); sync(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) setOpen(false, true); });
    document.addEventListener("click", (e) => { if (!panel.hidden && !wrap.contains(e.target)) setOpen(false); });
    sync();
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
