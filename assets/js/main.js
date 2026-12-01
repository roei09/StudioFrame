/* Site behavior. Reads window.SITE_CONFIG (assets/js/site-config.js). No dependencies. */
(() => {
  "use strict";
  const C = window.SITE_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const icon = (id, extra = "") => `<svg aria-hidden="true" ${extra}><use href="#${id}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const waNumber = ((C.contact && C.contact.whatsapp) || "").replace(/\D/g, "");
  const waUrl = (text) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

  /* ---------- Brand slot ---------- */
  const brand = C.brand || {};
  $$("[data-brand]").forEach((el) => {
    if (brand.logo) {
      el.innerHTML = `<img src="${esc(brand.logo)}" alt="${esc(brand.logoAlt || brand.name || "")}" width="${Number(brand.logoWidth) || ""}" height="${Number(brand.logoHeight) || 32}" decoding="async">`;
    } else if (brand.name) {
      el.innerHTML = `<span class="brand-name">${esc(brand.name)}</span>`;
    }
    if (brand.name) el.setAttribute("aria-label", `${brand.name}, לראש העמוד`);
  });
  const nameEl = $("[data-brand-name]");
  if (nameEl) nameEl.textContent = brand.name || "";
  const yearEl = $("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- SEO from config ---------- */
  if (C.seo && C.seo.siteUrl) {
    const base = C.seo.siteUrl.replace(/\/$/, "");
    const canon = $("#canonical");
    if (canon) canon.href = base + "/";
  }

  /* ---------- WhatsApp links (fall back to the form when no number) ---------- */
  $$("[data-wa]").forEach((a) => {
    if (!waNumber) return; // keeps href="#lead"
    if (a.classList.contains("wa-link")) a.hidden = false; // only shown once a real number exists
    a.href = waUrl(a.dataset.waText || "");
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* Floating contact button (desktop): WhatsApp when a number is set, otherwise the form */
  const floatCta = $("[data-float-cta]");
  if (floatCta && waNumber) { floatCta.classList.add("is-wa"); $(".float-label", floatCta).textContent = "כתבו לנו בוואטסאפ"; }

  const barCta = $("[data-bar-cta]");
  if (barCta && waNumber) { barCta.href = waUrl("היי, ראיתי את האתר ואשמח לשמוע על סרטון למוצר שלי."); barCta.target = "_blank"; barCta.rel = "noopener"; barCta.classList.add("btn-wa"); barCta.textContent = "כתבו לנו בוואטסאפ"; }

  /* ---------- Footer contact ---------- */
  const contactList = $("[data-contact]");
  if (contactList) {
    const items = [];
    if (waNumber) items.push(`<li><a href="${waUrl("היי, ראיתי את האתר ואשמח לשמוע פרטים")}" target="_blank" rel="noopener">וואטסאפ</a></li>`);
    if (C.contact && C.contact.email) items.push(`<li><a href="mailto:${esc(C.contact.email)}" dir="ltr">${esc(C.contact.email)}</a></li>`);
    if (C.contact && C.contact.phone) items.push(`<li><a href="tel:${esc(C.contact.phone.replace(/[^\d+]/g, ""))}" dir="ltr">${esc(C.contact.phone)}</a></li>`);
    const soc = C.social || {};
    [["instagram", "Instagram"], ["tiktok", "TikTok"], ["facebook", "Facebook"]].forEach(([k, label]) => {
      if (soc[k]) items.push(`<li><a href="${esc(soc[k])}" target="_blank" rel="noopener">${label}</a></li>`);
    });
    // Nothing connected yet → keep the form link already in the HTML (FAQ lives in the nav column)
    if (items.length) contactList.innerHTML = items.join("");
  }

  /* Latin product/brand terms shouldn't be machine-translated */
  $$("bdi:not([dir])").forEach((b) => b.setAttribute("translate", "no"));

  /* ---------- Header: solid on scroll, mobile menu ---------- */
  const header = $("[data-header]");
  const onScroll = () => header && header.classList.toggle("is-solid", scrollY > 24);
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });

  const menuBtn = $("[data-menu]");
  const nav = $("#nav");
  const setMenu = (open) => {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    menuBtn.innerHTML = icon(open ? "i-close" : "i-menu") + `<span class="sr">${open ? "סגירת תפריט" : "פתיחת תפריט"}</span>`;
  };
  if (menuBtn) {
    menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
    $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); } });
    matchMedia("(min-width: 961px)").addEventListener("change", (m) => m.matches && setMenu(false));
  }

  /* ---------- Fold secondary columns on phones (open everywhere else, and without JS) ---------- */
  const folds = $$("details.fold");
  if (folds.length) {
    const phone = matchMedia("(max-width: 760px)");
    const syncFolds = () => folds.forEach((d) => {
      d.open = !phone.matches;
      const s = $("summary", d);
      if (phone.matches) s.removeAttribute("tabindex"); else s.setAttribute("tabindex", "-1");
    });
    // On wider screens the columns are plain lists: summaries don't toggle
    folds.forEach((d) => $("summary", d).addEventListener("click", (e) => { if (!phone.matches) e.preventDefault(); }));
    syncFolds();
    phone.addEventListener("change", syncFolds);
  }

  /* ---------- Showreel ---------- */
  const track = $("[data-reel-track]");
  const filtersEl = $("[data-filters]");
  const reel = $("[data-reel]");
  const clips = (C.showreel || []).filter((c) => c && c.title);
  const scenes = ["scene-b", "scene-a", "scene-e", "scene-c", "scene-d", "scene-f"];
  const artIds = ["serum", "box", "lamp", "charger", "shaker", "jar"];

  if (track && !clips.length) {
    // Empty state: no work yet → keep the section heading, drop the empty strip and its controls
    [reel, $(".reel-foot"), filtersEl].forEach((el) => el && el.remove());
  } else if (track) {
    track.innerHTML = clips.map((c, i) => {
      const hasVideo = !!c.src;
      const media = hasVideo
        ? `<video playsinline muted loop preload="none" ${c.poster ? `data-poster="${esc(c.poster)}"` : ""} aria-label="${esc(c.title)}" data-idx="${i}">
             ${c.webm ? `<source src="${esc(c.webm)}" type="video/webm">` : ""}<source src="${esc(c.src)}" type="video/mp4">
           </video>
           <div class="clip-controls">
             <button class="icon-btn clip-play" type="button" data-play aria-label="הפעלת הסרטון: ${esc(c.title)}">${icon("i-play")}</button>
             <button class="icon-btn" type="button" data-mute aria-label="הפעלת סאונד" aria-pressed="false">${icon("i-muted")}</button>
             <button class="icon-btn clip-expand" type="button" data-expand aria-label="צפייה מוגדלת: ${esc(c.title)}">${icon("i-expand")}</button>
           </div>`
        : `<div class="pending ${scenes[i % scenes.length]}">
             ${c.poster ? `<img class="pending-poster" src="${esc(c.poster)}" alt="" loading="lazy" decoding="async">` : (artIds.includes(c.art) ? `<svg class="prod" aria-hidden="true"><use href="#p-${c.art}"/></svg>` : "")}
             <span class="feed-ui" aria-hidden="true"><span>${icon("i-heart")}</span><span>${icon("i-comment")}</span><span>${icon("i-share")}</span></span>
             ${Array.isArray(c.hook) && c.hook.length ? `<span class="caption">${c.hook.map((l) => `<span>${esc(l)}</span>`).join("")}</span>` : ""}
             ${c.length ? `<span class="tc">${esc(c.length)}</span>` : ""}
           </div>`;
      const badge = c.concept ? `<span class="badge">דוגמת קונספט</span>`
        : hasVideo ? `<span class="badge badge-real">עבודה ללקוח</span>` : "";
      return `<li class="clip" data-cat="${esc(c.category)}">
        <div class="clip-frame">${media}${badge}</div>
        <div class="clip-meta"><h3>${esc(c.title)}</h3><p><bdi>${esc(c.category)}</bdi></p><span class="type">${esc(c.type)}</span>${hasVideo ? "" : `<span class="soon">פריים פתיחה והוק</span>`}</div>
      </li>`;
    }).join("");

    if (!clips.some((c) => c.concept)) { const n = $("[data-reel-note]"); if (n) n.remove(); }

    // Filters
    const cats = [...new Set(clips.map((c) => c.category))];
    if (filtersEl && cats.length > 1) {
      filtersEl.innerHTML = [`<button class="chip" type="button" aria-pressed="true" data-cat="*">הכל</button>`]
        .concat(cats.map((c) => `<button class="chip" type="button" aria-pressed="false" data-cat="${esc(c)}"><bdi>${esc(c)}</bdi></button>`)).join("");
      const applyCat = (cat, fromUser) => {
        if (cat !== "*" && !cats.includes(cat)) cat = "*";
        $$(".chip", filtersEl).forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.cat === cat)));
        $$(".clip", track).forEach((li) => { li.hidden = cat !== "*" && li.dataset.cat !== cat; });
        if (fromUser) {
          pauseAll();
          reel.scrollTo({ left: 0, behavior: reduceMotion ? "auto" : "smooth" });
          const u = new URL(location.href);
          if (cat === "*") u.searchParams.delete("cat"); else u.searchParams.set("cat", cat);
          history.replaceState(null, "", u);
        }
        updateReelNav();
      };
      filtersEl.addEventListener("click", (e) => {
        const b = e.target.closest(".chip"); if (b) applyCat(b.dataset.cat, true);
      });
      const initial = new URLSearchParams(location.search).get("cat");
      if (initial) queueMicrotask(() => applyCat(initial, false));
    } else if (filtersEl) filtersEl.remove();

    // Video controls: one clip plays at a time; pause when off-screen
    const pauseAll = (except) => $$("video", track).forEach((v) => { if (v !== except && !v.paused) v.pause(); });
    const syncBtn = (v) => {
      const b = $("[data-play]", v.parentElement); if (!b) return;
      const title = b.getAttribute("aria-label").split(": ").slice(1).join(": ");
      b.innerHTML = icon(v.paused ? "i-play" : "i-pause");
      b.setAttribute("aria-label", `${v.paused ? "הפעלת" : "עצירת"} הסרטון: ${title}`);
    };
    track.addEventListener("click", (e) => {
      const play = e.target.closest("[data-play]");
      const mute = e.target.closest("[data-mute]");
      if (play) {
        const v = $("video", play.closest(".clip-frame"));
        delete v.dataset.preview; // from here on it's the visitor's playback
        if (v.paused) { pauseAll(v); v.play().catch(() => {}); } else v.pause();
      }
      if (mute) {
        const v = $("video", mute.closest(".clip-frame"));
        delete v.dataset.preview;
        v.muted = !v.muted;
        mute.setAttribute("aria-pressed", String(!v.muted));
        mute.setAttribute("aria-label", v.muted ? "הפעלת סאונד" : "השתקה");
        mute.innerHTML = icon(v.muted ? "i-muted" : "i-sound");
      }
    });
    $$("video", track).forEach((v) => { v.addEventListener("play", () => syncBtn(v)); v.addEventListener("pause", () => syncBtn(v)); });
    if ("IntersectionObserver" in window) {
      const vio = new IntersectionObserver((ents) => ents.forEach((en) => { if (!en.isIntersecting && !en.target.paused) en.target.pause(); }), { threshold: 0.25 });
      $$("video", track).forEach((v) => vio.observe(v));
    }

    // Lazy posters: only fetch a poster when the clip is close to the viewport
    const lazyPosters = $$("video[data-poster]", track);
    if ("IntersectionObserver" in window) {
      const pio = new IntersectionObserver((ents) => ents.forEach((en) => {
        if (en.isIntersecting) { en.target.poster = en.target.dataset.poster; pio.unobserve(en.target); }
      }), { rootMargin: "300px" });
      lazyPosters.forEach((v) => pio.observe(v));
    } else lazyPosters.forEach((v) => (v.poster = v.dataset.poster));

    // Let the work speak: the real clip most in view plays muted on its own (one at a time).
    // Skipped under reduced motion, the site's "stop animations" setting, and Save-Data.
    const still = () => reduceMotion || document.documentElement.classList.contains("a11y-still");
    const saveData = !!(navigator.connection && navigator.connection.saveData);
    // With a mouse, hover is the one preview mechanism (two competing ones made videos start/stop = flicker).
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer && !saveData && "IntersectionObserver" in window) {
      const seen = new Map();
      const autoIO = new IntersectionObserver((ents) => {
        ents.forEach((en) => seen.set(en.target, en.intersectionRatio));
        if (still()) return;
        const userPlaying = $$("video", track).some((v) => !v.paused && !v.dataset.preview);
        if (userPlaying) return;
        const clipVisible = (v) => !v.closest(".clip").hidden;
        const best = [...seen].filter(([v, r]) => r >= 0.6 && clipVisible(v)).sort((a, b) => b[1] - a[1])[0];
        $$("video[data-preview]", track).forEach((v) => { if (!best || v !== best[0]) { v.pause(); delete v.dataset.preview; } });
        if (best && best[0].paused) { const v = best[0]; v.muted = true; v.dataset.preview = "1"; v.play().catch(() => { delete v.dataset.preview; }); }
      }, { threshold: [0, 0.6, 0.9] });
      $$("video", track).forEach((v) => autoIO.observe(v));
    }

    // Desktop hover preview (muted). A short intent delay so sweeping the mouse across the grid doesn't
    // start and stop every clip; the clip starts buffering on enter so it's ready when the delay ends.
    if (finePointer && !reduceMotion) {
      $$(".clip-frame", track).forEach((f) => {
        const v = $("video", f); if (!v) return;
        let timer = 0;
        f.addEventListener("pointerenter", () => {
          if (still() || !v.paused || !v.muted) return;
          if (v.preload === "none") v.preload = "auto";
          clearTimeout(timer);
          timer = setTimeout(() => {
            if (!v.paused) return;
            // Never interrupt a clip the visitor started; only one preview at a time
            if ($$("video", track).some((o) => o !== v && !o.paused && !o.dataset.preview)) return;
            $$("video[data-preview]", track).forEach((o) => { if (o !== v) { o.pause(); delete o.dataset.preview; } });
            v.dataset.preview = "1";
            v.play().catch(() => { delete v.dataset.preview; });
          }, 180);
        });
        f.addEventListener("pointerleave", () => {
          clearTimeout(timer);
          if (v.dataset.preview) { v.pause(); delete v.dataset.preview; }
        });
      });
    }

    // Enlarged viewing: one native <dialog> player shared by all clips
    const videoClips = clips.map((c, i) => ({ ...c, i })).filter((c) => c.src);
    if (videoClips.length) {
      const dlg = document.createElement("dialog");
      dlg.className = "lightbox";
      dlg.setAttribute("aria-label", "צפייה בסרטון");
      dlg.innerHTML = `<div class="lb-inner">
          <button class="icon-btn lb-close" type="button" aria-label="סגירה">${icon("i-close")}</button>
          <div class="lb-stage"><video class="lb-video" controls playsinline preload="metadata"></video></div>
          <div class="lb-bar">
            <button class="icon-btn lb-prev" type="button" aria-label="לסרטון הקודם">${icon("i-chev-prev")}</button>
            <div class="lb-meta"><p class="lb-title"></p><p class="lb-cat"></p></div>
            <button class="icon-btn lb-next" type="button" aria-label="לסרטון הבא">${icon("i-chev-next")}</button>
          </div>
          <a class="btn btn-primary lb-cta" href="#lead">אני רוצה סרטון כזה למוצר שלי</a>
        </div>`;
      document.body.append(dlg);
      const lv = $(".lb-video", dlg);
      let cur = 0, opener = null;
      const show = (k) => {
        cur = (k + videoClips.length) % videoClips.length;
        const c = videoClips[cur];
        lv.innerHTML = (c.webm ? `<source src="${esc(c.webm)}" type="video/webm">` : "") + `<source src="${esc(c.src)}" type="video/mp4">`;
        if (c.poster) lv.poster = c.poster; else lv.removeAttribute("poster");
        lv.load(); lv.muted = false; lv.play().catch(() => {});
        $(".lb-title", dlg).textContent = c.title;
        $(".lb-cat", dlg).textContent = c.category || "";
        $$(".lb-prev,.lb-next", dlg).forEach((b) => (b.hidden = videoClips.length < 2));
      };
      const open = (idx, from) => { pauseAll(); opener = from; show(videoClips.findIndex((c) => c.i === idx)); dlg.showModal(); };
      dlg.addEventListener("close", () => { lv.pause(); lv.removeAttribute("src"); lv.innerHTML = ""; lv.load(); if (opener) opener.focus(); });
      $(".lb-close", dlg).addEventListener("click", () => dlg.close());
      $(".lb-next", dlg).addEventListener("click", () => show(cur + 1));
      $(".lb-prev", dlg).addEventListener("click", () => show(cur - 1));
      // A tap on any empty area (backdrop, the space around the video, the gaps in the bottom bar) closes the player
      const lbInner = $(".lb-inner", dlg), lbBar = $(".lb-bar", dlg);
      dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target === lbInner || e.target === lbBar) dlg.close(); });
      dlg.addEventListener("keydown", (e) => {
        if (e.target === lv) return; // let the native player keep its own arrow keys
        if (e.key === "ArrowLeft") show(cur + 1);
        if (e.key === "ArrowRight") show(cur - 1);
      });
      // Phone: swipe sideways on the video to move between clips (RTL: swipe right = next, like the reel)
      let tx = 0, ty = 0;
      const stage = $(".lb-stage", dlg);
      stage.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
      stage.addEventListener("touchend", (e) => {
        if (videoClips.length < 2) return;
        const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) show(cur + (dx > 0 ? 1 : -1));
      }, { passive: true });

      // From the portfolio straight to ordering: WhatsApp when connected, otherwise the form with the clip noted
      const lbCta = $(".lb-cta", dlg);
      lbCta.addEventListener("click", (e) => {
        const c = videoClips[cur];
        if (waNumber) {
          lbCta.href = waUrl(`היי, ראיתי באתר את הסרטון "${c.title}" ואשמח לסרטון כזה למוצר שלי.`);
          lbCta.target = "_blank"; lbCta.rel = "noopener";
          return;
        }
        e.preventDefault();
        const form = $("#lead form") || $("form[data-lead]") || $("form");
        if (form) {
          let ref = form.querySelector('input[name="ref"]');
          if (!ref) { ref = document.createElement("input"); ref.type = "hidden"; ref.name = "ref"; form.append(ref); }
          ref.value = c.title;
        }
        opener = null; dlg.close();
        const target = $("#lead") || $("#contact");
        if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        const first = form && form.querySelector("input[required]");
        if (first) {
          let done = false;
          const focusFirst = () => { if (!done) { done = true; first.focus({ preventScroll: true }); } };
          if (reduceMotion) focusFirst();
          else { addEventListener("scrollend", focusFirst, { once: true }); setTimeout(focusFirst, 1500); }
        }
      });

      track.addEventListener("click", (e) => {
        const ex = e.target.closest("[data-expand]");
        // A tap anywhere on a video (not on its small buttons) also opens the large player: easier on phones
        const frame = e.target.closest(".clip-frame");
        if (!ex && (!frame || e.target.closest("button"))) return;
        const v = $("video", ex ? ex.closest(".clip-frame") : frame); if (!v) return;
        open(Number(v.dataset.idx), ex || $("[data-expand]", frame));
      });
    }
    // Prev / next (RTL: scrollLeft is 0 at the start and negative going forward)
    const prev = $("[data-reel-prev]"), next = $("[data-reel-next]");
    const step = () => { const c = $(".clip:not([hidden])", track); return c ? c.getBoundingClientRect().width + 20 : 300; };
    const updateReelNav = () => {
      if (!prev || !next) return;
      const max = reel.scrollWidth - reel.clientWidth;
      const pos = Math.abs(reel.scrollLeft);
      prev.disabled = pos < 4;
      next.disabled = pos > max - 4;
    };
    if (prev && next) {
      next.addEventListener("click", () => reel.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" }));
      prev.addEventListener("click", () => reel.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" }));
      reel.addEventListener("scroll", updateReelNav, { passive: true });
      addEventListener("resize", updateReelNav);
      updateReelNav();
    }
  }

  /* ---------- Hero footage: the three frames hold short, silent clips of real work (in index.html) ---------- */
  // Posters show first; the clips start only after the page has loaded, never under reduced motion,
  // the site's "stop animations" setting or Save-Data, and pause while the hero is off screen.
  const heroVids = $$(".stage .hero-video");
  const heroMain = $(".f-main");
  if (heroVids.length && heroMain) {
    const stage = heroMain.closest(".stage");
    const stillHero = () => reduceMotion || document.documentElement.classList.contains("a11y-still") || !!(navigator.connection && navigator.connection.saveData);
    let userPaused = stillHero(), inView = true, loaded = document.readyState === "complete";
    const playAll = () => heroVids.forEach((v) => { if (v.preload === "none") v.preload = "auto"; v.play().catch(() => {}); });
    const pauseAllHero = () => heroVids.forEach((v) => v.pause());
    const sync = () => { if (loaded && inView && !userPaused) playAll(); else pauseAllHero(); };

    // Looping motion > 5s needs a pause control (WCAG 2.2.2): one button for all three clips
    if (stage) stage.removeAttribute("aria-hidden");
    // Everything in the stage is decorative except the pause button (which sits in the main frame)
    $$(".frame", stage).forEach((f) => { if (f !== heroMain) f.setAttribute("aria-hidden", "true"); });
    [...heroMain.children].forEach((el) => el.setAttribute("aria-hidden", "true"));
    $$(".chip-float", stage).forEach((c) => c.setAttribute("aria-hidden", "true"));
    const pb = document.createElement("button");
    pb.type = "button"; pb.className = "icon-btn hero-pause";
    const syncBtnHero = () => { pb.innerHTML = icon(userPaused ? "i-play" : "i-pause"); pb.setAttribute("aria-label", userPaused ? "הפעלת סרטוני הפתיחה" : "עצירת סרטוני הפתיחה"); };
    pb.addEventListener("click", () => { userPaused = !userPaused; syncBtnHero(); sync(); });
    heroMain.append(pb); syncBtnHero();

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => { inView = en.isIntersecting; sync(); }, { threshold: 0.15 }).observe(stage);
    }
    if (!loaded) addEventListener("load", () => { loaded = true; sync(); }, { once: true });
    else sync();
  }

  /* ---------- Testimonials (real ones only; section hidden while empty) ---------- */
  const reviews = (C.testimonials || []).filter((r) => r && r.quote && r.name);
  let reviewsEl = null;
  if (reviews.length && $("#pricing")) {
    const sec = document.createElement("section");
    sec.className = "reviews theme-light"; sec.id = "reviews"; sec.setAttribute("aria-labelledby", "reviews-title");
    sec.innerHTML = `<div class="wrap"><div class="section-head reviews-head"><h2 id="reviews-title" class="display h2">מה אומרים עלינו</h2></div><ul class="reviews-list" data-reviews></ul></div>`;
    $("#pricing").before(sec);
    reviewsEl = $("[data-reviews]", sec);
  }
  if (reviewsEl) {
    reviewsEl.innerHTML = reviews.map((r) => `<li class="review"><blockquote><p>${esc(r.quote)}</p></blockquote>
      <p class="review-by"><strong>${esc(r.name)}</strong>${r.business ? `, ${r.link ? `<a href="${esc(r.link)}" target="_blank" rel="noopener nofollow">${esc(r.business)}</a>` : esc(r.business)}` : ""}</p></li>`).join("");
    reviewsEl.closest("section").hidden = false;
  }

  /* ---------- Pricing ---------- */
  const inc = $("[data-includes]");
  const incIcons = {
    idea: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>',
    box: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9zM4 7.5 12 12l8-4.5M12 12v9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>'
  };
  if (inc) inc.innerHTML = (C.packageIncludes || []).map((g) => typeof g === "string"
    ? `<li>${icon("i-check")}${esc(g)}</li>`
    : `<li class="inc-group"><div class="inc-head"><span class="inc-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${incIcons[g.icon] || ""}</svg></span><h4>${esc(g.title)}</h4></div>
        <ul>${g.items.map((t) => `<li>${icon("i-check")}<span>${esc(t)}</span></li>`).join("")}</ul></li>`).join("");

  const rates = $("[data-rates]");
  if (rates) {
    const cur = C.currency || "₪";
    const nf = new Intl.NumberFormat("he-IL");
    const fmt = (n) => nf.format(Math.round(Number(n)));
    const money = (n) => `<bdi dir="ltr">${fmt(n)}</bdi> ${cur}`;
    const P = C.prices || {};
    const lengths = Object.keys(P).map(Number).sort((a, b) => a - b);
    const mk = C.market || {};
    const hasMarket = Number(mk.creatorMin) > 0 && Number(mk.creatorMax) > 0;
    const rev = C.revisions || {};
    let len = lengths.includes(Number(C.defaultLength)) ? Number(C.defaultLength) : lengths[0];

    // Length switch (15 / 30 / 60 seconds)
    // Reuse the pre-rendered controls in the HTML when present (no duplicates)
    const sw = $(".len-switch") || document.createElement("div");
    const swStatic = sw.isConnected;
    sw.className = "len-switch"; sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "אורך הסרטון");
    sw.innerHTML = `<span class="len-label">אורך הסרטון:</span>` +
      lengths.map((l) => `<button type="button" data-len="${l}" aria-pressed="false"><bdi dir="ltr">${l}</bdi> שניות</button>`).join("");
    if (lengths.length && !swStatic) rates.before(sw);
    if (C.vatIncluded && !$(".vat-note")) { const v = document.createElement("p"); v.className = "vat-note"; v.textContent = "כל המחירים כוללים מע\"מ. בלי עלויות נוספות שמתגלות בסוף."; sw.after(v); }


    const revSlot = $("[data-rev-note]");
    const render = () => {
      const tbl = P[len] || {};
      const single = Number(tbl[1]) || 0;
      // Free revision value = share of this length's single-video price (rounded to whole shekels)
      const freeValue = single && Number(rev.freeValueShare) > 0 ? Math.round(single * Number(rev.freeValueShare)) : 0;
      rates.innerHTML = (C.packages || []).map((p) => {
        const n = Number(p.videos) || 1;
        const price = Number(tbl[n]);
        const hasPrice = price > 0;
        const anchor = single * n;
        const save = hasPrice && n > 1 && anchor > price ? anchor - price : 0;
        const pct = save ? Math.round((save / anchor) * 100) : 0;
        const msg = `היי, ראיתי באתר את ${p.name} של ${len} שניות${hasPrice ? ` (${fmt(price)} ${cur})` : ""} ואשמח להתחיל.`;
        const href = waNumber ? waUrl(msg) : "#lead";
        const ext = waNumber ? ` target="_blank" rel="noopener"` : ` data-pick="${esc(p.videos)}"`;
        const gift = `<svg class="perk-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM3 7.5h18V11H3zM12 7.5V21M12 7.5S10.5 3 8 3.6C6 4.1 6.6 7.5 12 7.5zM12 7.5S13.5 3 16 3.6c2 .5 1.4 3.9-4 3.9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
        // Upsell: what the next-smaller package costs, so the step up is visible (real numbers only)
        const smaller = (C.packages || []).map((q) => Number(q.videos)).filter((v) => v < n).sort((a, b) => b - a)[0];
        const stepUp = smaller && Number(tbl[smaller]) > 0 ? price - Number(tbl[smaller]) : 0;
        const feats = (n > 1
          ? [`${n} סרטונים באורך <bdi dir="ltr">${len}</bdi> שניות`, `${n} תסריטים והוקים מקוריים`, `${n} זוויות שונות לבדיקה במודעות`, "קריינות וכתוביות בעברית"]
          : [`סרטון אחד באורך <bdi dir="ltr">${len}</bdi> שניות`, "תסריט והוק מקוריים", "קריינות וכתוביות בעברית"])
          .map((f) => `<li>${icon("i-check")}<span>${f}</span></li>`).join("") +
          `<li class="feat-gift">${gift}<span>תיקון אחד במתנה${freeValue ? ` <small>(שווי <bdi dir="ltr">${fmt(freeValue)}</bdi> ${cur})</small>` : ""}</span></li>`;
        return `<article class="plan${p.featured ? " featured" : ""}" data-n="${n}">
          ${p.featured ? `<span class="plan-flag">★ הכי משתלם</span>` : ""}
          <div class="plan-top"><h3 class="plan-name">${esc(p.name)}</h3><p class="plan-sub">${esc(p.note || "")}</p></div>
          <div class="plan-pricebox">
            ${hasPrice ? `<span class="plan-amount"><bdi dir="ltr">${fmt(price)}</bdi><span class="plan-cur">${cur}</span></span>
            <p class="plan-line">${save ? `<s class="plan-old"><span class="sr">במקום </span><bdi dir="ltr">${fmt(anchor)}</bdi> ${cur}</s><span class="plan-pill">חוסכים <bdi dir="ltr">${fmt(save)}</bdi> ${cur}</span>` : `<span class="plan-quiet">מחיר לסרטון אחד</span>`}</p>
            ${n > 1 ? `<p class="plan-unit"><strong><bdi dir="ltr">${fmt(price / n)}</bdi> ${cur} לסרטון</strong> במקום <bdi dir="ltr">${fmt(single)}</bdi> ${cur}</p>` : `<p class="plan-unit">&nbsp;</p>`}` : ""}
          </div>
          <ul class="plan-feats">${feats}</ul>
          <div class="plan-action">
            <a class="btn ${p.featured ? "btn-primary" : "btn-ghost"} plan-cta" href="${href}"${ext} aria-label="להזמין ${esc(p.name)} של ${len} שניות">${p.featured ? "אני רוצה את החבילה הזו" : "להזמין"}</a>
            ${p.featured && stepUp > 0 ? `<p class="plan-upsell">רק <strong><bdi dir="ltr">${fmt(stepUp)}</bdi> ${cur}</strong> יותר מ-${smaller} סרטונים, ומקבלים עוד ${n - smaller}</p>` : ""}
          </div>
        </article>`;
      }).join("");
      if (revSlot && rev.paidPrice) revSlot.innerHTML = `<p><strong>תיקון אחד בחינם בכל הזמנה, עלינו</strong>: בסרטון בודד או בסרטון אחד לבחירתכם מתוך החבילה${freeValue ? ` (שווי <bdi dir="ltr">${fmt(freeValue)}</bdi> ${cur})` : ""}. כל תיקון נוסף: <bdi dir="ltr">${fmt(rev.paidPrice)}</bdi> ${cur} (עד 4 תיקונים לסרטון). שינוי קונספט, דמות או תסריט שכבר אושר הוא הפקה חדשה.</p>`;
      sw.querySelectorAll("[data-len]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.len) === len)));
      $$("[data-len-now]").forEach((el) => (el.textContent = String(len)));
    };    sw.addEventListener("click", (e) => { const b = e.target.closest("[data-len]"); if (!b) return; len = Number(b.dataset.len); render(); syncHint(); });

    // Phone: packages swipe sideways; dots show which one is in view
    const hint = $(".swipe-hint") || document.createElement("div");
    hint.className = "swipe-hint"; hint.setAttribute("aria-hidden", "true");
    if (!hint.isConnected) rates.after(hint);
    const syncHint = () => {
      const cards = $$(".plan", rates).sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right);
      if (hint.children.length !== cards.length) hint.innerHTML = cards.map(() => "<span></span>").join("");
      const mid = rates.getBoundingClientRect().left + rates.clientWidth / 2;
      let best = 0, bestD = Infinity;
      cards.forEach((c, i) => { const r = c.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid); if (d < bestD) { bestD = d; best = i; } });
      [...hint.children].forEach((s, i) => s.classList.toggle("on", i === best));
    };
    rates.addEventListener("scroll", () => requestAnimationFrame(syncHint), { passive: true });
    addEventListener("resize", syncHint);
    setTimeout(syncHint, 0); // after the first render below
    render();

    // Prices per length in the "which length" section and the comparison table
    $$("[data-len-price]").forEach((el) => { const v = Number((P[el.dataset.lenPrice] || {})[1]); if (v) el.innerHTML = `סרטון בודד: ${money(v)}`; });
    const ourCell = $("[data-our-price]");
    // Lowest per-video price and where it comes from (package size + length), so "from 150" is never ambiguous
    const offers = lengths.flatMap((l) => Object.entries(P[l]).map(([n, v]) => ({ l, n: Number(n), per: Number(v) / Number(n) }))).filter((o) => o.per > 0);
    const best = offers.slice().sort((a, b) => a.per - b.per)[0];
    const singleOffers = offers.filter((o) => o.n === 1).sort((a, b) => a.per - b.per);
    const minSingle = singleOffers[0];
    if (best) {
      $$("[data-our-from]").forEach((el) => (el.textContent = fmt(best.per)));
      $$("[data-our-pack]").forEach((el) => (el.textContent = String(best.n)));
      $$("[data-our-pack-len]").forEach((el) => (el.textContent = String(best.l)));
    }
    if (minSingle) $$("[data-our-single]").forEach((el) => (el.textContent = fmt(minSingle.per)));
    if (ourCell && best && minSingle) ourCell.innerHTML =
      `<span class="our-price">סרטון בודד (<bdi dir="ltr">${minSingle.l}</bdi> שניות): ${money(minSingle.per)}</span><span class="our-price">בחבילת ${best.n} (<bdi dir="ltr">${best.l}</bdi> שניות): ${money(best.per)} לסרטון</span><a class="our-price-link" href="#pricing">סרטונים ארוכים יותר: לכל המחירים</a>`;

    // Without WhatsApp: preselect the package in the form
    rates.addEventListener("click", (e) => {
      const a = e.target.closest("[data-pick]"); if (!a) return;
      const sel = $("#f-qty"); if (!sel) return;
      const n = a.dataset.pick;
      const opt = [...sel.options].find((o) => o.text.startsWith(n === "1" ? "סרטון אחד" : n + " "));
      if (opt) sel.value = opt.value;
      const ls = $("#f-len"); if (ls) ls.value = String(len);
      const lf = $("[data-lead]"); if (lf) lf.dispatchEvent(new Event("quote:refresh"));
    });
  }
  /* ---------- Lead form → WhatsApp ---------- */
  const form = $("[data-lead]");
  if (form) {
    const status = $("[data-status]", form);
    const msgs = {
      name: { empty: "נא למלא שם. גם שם פרטי מספיק." },
      business: { empty: "נא למלא את שם העסק או החנות." },
      link: { empty: "נא להדביק קישור לחנות או לעמוד המוצר.", bad: "הקישור לא נראה תקין. העתיקו אותו משורת הכתובת בדפדפן, למשל https://shop.co.il/product" },
      phone: { empty: "נא למלא מספר טלפון.", bad: "נא למלא מספר טלפון תקין." }
    };
    const setErr = (input, text) => {
      const field = input.closest(".field");
      const hintId = ($(".hint", field) || {}).id;
      let el = $(".err", field);
      if (text) {
        if (!el) { el = document.createElement("p"); el.className = "err"; el.id = input.id + "-err"; input.after(el); }
        el.textContent = text;
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", [el.id, hintId].filter(Boolean).join(" "));
        field.classList.remove("is-valid");
      } else {
        if (el) el.remove();
        input.removeAttribute("aria-invalid");
        if (hintId) input.setAttribute("aria-describedby", hintId); else input.removeAttribute("aria-describedby");
        field.classList.toggle("is-valid", !!input.value.trim());
      }
    };
    // "shop.co.il/x" → "https://shop.co.il/x" so a missing protocol isn't an error
    const fixLink = (input) => {
      const v = input.value.trim();
      if (v && !/^[a-z][a-z\d+.-]*:/i.test(v) && /^[^\s/]+\.[^\s/]{2,}/.test(v)) input.value = "https://" + v.replace(/^\/+/, "");
    };
    const check = (input) => {
      if (input.name === "link") fixLink(input);
      const v = input.value.trim();
      const m = msgs[input.name] || { empty: "נא למלא את השדה." };
      let err = v ? "" : m.empty;
      if (!err && input.name === "link") { try { const u = new URL(v); if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".")) err = m.bad; } catch { err = m.bad; } }
      if (!err && input.name === "phone" && v.replace(/\D/g, "").length < 9) err = m.bad;
      setErr(input, err);
      return !err;
    };
    $$("input[required]", form).forEach((i) => i.addEventListener("blur", () => { if (i.value) check(i); }));
    $$("input[required]", form).forEach((i) => i.addEventListener("input", () => { if (i.getAttribute("aria-invalid")) check(i); }));

    const valid = () => {
      status.className = "form-status";
      const bad = $$("input[required]", form).filter((i) => !check(i));
      if (bad.length) {
        bad[0].focus();
        status.classList.add("is-error");
        status.textContent = bad.length === 1 ? "יש שדה אחד שצריך להשלים לפני השליחה." : `יש ${bad.length} שדות שצריך להשלים לפני השליחה.`;
        return false;
      }
      status.textContent = "";
      return true;
    };

    // Price summary: reads the same price list as the cards (no separate numbers)
    const qtySel = $("#f-qty", form), lenSel = $("#f-len", form);
    const quoteEl = $("[data-quote]", form);
    const PL = C.prices || {};
    const curS = C.currency || "₪";
    const nfS = new Intl.NumberFormat("he-IL");
    const fmtS = (n) => nfS.format(Math.round(Number(n)));
    const getQuote = () => {
      const n = Number(qtySel && qtySel.value), l = Number(lenSel && lenSel.value);
      const total = n && l ? Number((PL[l] || {})[n]) : 0;
      const single = l ? Number((PL[l] || {})[1]) : 0;
      // Saving = the same number of single videos at this length minus the package price (same math as the cards)
      const save = total > 0 && n > 1 && single > 0 && single * n > total ? single * n - total : 0;
      return total > 0 ? { n, l, total, per: total / n, save, single } : null;
    };
    const qtyLabel = (n) => (n === 1 ? "סרטון אחד" : `${n} סרטונים`);
    const renderQuote = () => {
      if (!quoteEl) return;
      const q = getQuote();
      quoteEl.classList.toggle("is-open", !q);
      quoteEl.innerHTML = q
        ? `<p class="quote-total"><span>המחיר לפי המחירון</span><strong><bdi dir="ltr" data-q-total>${fmtS(q.total)}</bdi> ${curS}</strong></p>
           <p class="quote-meta" data-q-meta><span data-q-what>${qtyLabel(q.n)} של <bdi dir="ltr">${q.l}</bdi> שניות</span>${q.n > 1 ? `<span><bdi dir="ltr" data-q-per>${fmtS(q.per)}</bdi> ${curS} לסרטון בממוצע</span>` : ""}${C.vatIncluded ? "<span>כולל מע\"מ</span>" : ""}</p>
           ${q.save ? `<p class="quote-save">חוסכים <bdi dir="ltr" data-q-save>${fmtS(q.save)}</bdi> ${curS} לעומת ${q.n} סרטונים בודדים (<bdi dir="ltr">${fmtS(q.single * q.n)}</bdi> ${curS})</p>` : ""}`
        : `<p class="quote-open">בחרו כמות ואורך כדי לראות את המחיר. לא בטוחים? השאירו "עוד לא יודע/ת" ונעזור לכם לבחור.</p>`;
    };
    [qtySel, lenSel].forEach((s) => s && s.addEventListener("change", renderQuote));
    renderQuote();
    form.addEventListener("quote:refresh", renderQuote); // fired when a package button preselects the form

    const buildText = () => {
      const d = Object.fromEntries(new FormData(form));
      const q = getQuote();
      const qtyText = qtySel ? qtySel.options[qtySel.selectedIndex].text : d.qty;
      return [
        "היי, ראיתי את האתר ואשמח לסרטון למוצר שלי.",
        `שם: ${d.name}`,
        `העסק: ${d.business}`,
        `קישור: ${d.link}`,
        `כמות: ${qtyText}`,
        `אורך: ${d.length === "?" ? "עוד לא יודע/ת" : d.length + " שניות"}`
      ].concat(q ? [`מחיר לפי המחירון: ${fmtS(q.total)} ${curS}${q.n > 1 ? ` (${fmtS(q.per)} ${curS} לסרטון בממוצע)` : ""}${C.vatIncluded ? ", כולל מע\"מ" : ""}`] : [])
        .concat(q && q.save ? [`חיסכון לעומת ${q.n} סרטונים בודדים: ${fmtS(q.save)} ${curS}`] : [])
        .concat(d.ref ? [`ראיתי באתר את הסרטון: ${d.ref}`] : []).join("\n");
    };

    // Fallback for desktops without WhatsApp: copy the ready message
    const copyBtn = $("[data-copy-msg]", form);
    if (copyBtn) copyBtn.addEventListener("click", async () => {
      if (!valid()) return;
      const text = buildText();
      // Clipboard API can stall or be blocked: give it 1.5s, then fall back to a hidden textarea copy
      const legacyCopy = () => {
        const ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0;inset-inline-start:-9999px";
        document.body.append(ta); ta.select();
        let ok = false; try { ok = document.execCommand("copy"); } catch {}
        ta.remove(); copyBtn.focus();
        if (!ok) throw new Error("copy failed");
      };
      try {
        try {
          if (!navigator.clipboard) throw new Error("no clipboard");
          await Promise.race([navigator.clipboard.writeText(text), new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 1500))]);
        } catch { legacyCopy(); }
        status.classList.add("is-ok");
        const oldBox = $(".copy-fallback", form); if (oldBox) oldBox.remove();
        const mail = C.contact && C.contact.email;
        status.innerHTML = mail
          ? `ההודעה הועתקה. אפשר להדביק אותה בכל אפליקציה, או <a href="mailto:${esc(mail)}?subject=${encodeURIComponent("סרטון למוצר")}&body=${encodeURIComponent(text)}">לשלוח במייל</a>.`
          : "ההודעה הועתקה. אפשר להדביק אותה בוואטסאפ בטלפון או בכל אפליקציה אחרת.";
        copyBtn.textContent = "הועתק ✓";
        setTimeout(() => (copyBtn.textContent = "אין לכם וואטסאפ במחשב? העתקת ההודעה"), 2500);
      } catch {
        // Browser blocked copying: show the ready message in a box that is already selected, so Ctrl+C / long-press works
        status.classList.add("is-error");
        status.textContent = "הדפדפן לא אישר העתקה אוטומטית. ההודעה מוכנה בתיבה למטה ומסומנת: העתיקו אותה ידנית (Ctrl+C או לחיצה ארוכה).";
        let box = $(".copy-fallback", form);
        if (!box) { box = document.createElement("textarea"); box.className = "copy-fallback"; box.readOnly = true; box.rows = 7; box.setAttribute("aria-label", "ההודעה המוכנה להעתקה"); status.after(box); }
        box.value = text; box.focus(); box.select();
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!valid()) return;
      if (!waNumber) {
        status.classList.add("is-error");
        status.textContent = "הטופס עוד לא מחובר (חסר מספר וואטסאפ בקובץ ההגדרות).";
        console.warn("SITE_CONFIG.contact.whatsapp is empty: the lead form cannot deliver.");
        return;
      }
      const text = buildText();
      const w = window.open(waUrl(text), "_blank", "noopener");
      if (!w) location.href = waUrl(text);
      status.classList.add("is-ok");
      status.textContent = "ההודעה נפתחה בוואטסאפ. לחצו שליחה, ונחזור אליכם.";
    });
  }

  /* ---------- Scroll-linked states ---------- */
  if ("IntersectionObserver" in window) {
    // One-time heading reveal + services bars
    const once = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); once.unobserve(en.target); }
    }), { rootMargin: "0px 0px -12% 0px" });
    $$("main section:not(.hero) h2").forEach((h) => { h.classList.add("reveal"); once.observe(h); });
    $$(".format").forEach((f) => once.observe(f));
    // Card groups enter together with a short stagger
    $$(".band-grid, .why-list, .steps, .terms-grid, .cmp, .rates").forEach((g) => { g.classList.add("stagger"); once.observe(g); });

    // Process: light the step in view
    const steps = $$(".step");
    const sio = new IntersectionObserver((ents) => ents.forEach((en) => en.isIntersecting && en.target.classList.add("is-on")),
      { rootMargin: "0px 0px -45% 0px" });
    steps.forEach((s) => sio.observe(s));

    // Mobile bar: after the hero, hidden while the contact section is on screen
    const bar = $("[data-mobile-bar]");
    const hero = $(".hero"), contact = $("#contact");
    if (bar && hero && contact) {
      let pastHero = false, atContact = false;
      const float = $("[data-float-cta]");
      const upd = () => { const on = pastHero && !atContact; bar.classList.toggle("is-on", on); if (float) float.classList.toggle("is-on", on); };
      new IntersectionObserver(([en]) => { pastHero = !en.isIntersecting; upd(); }).observe(hero);
      new IntersectionObserver(([en]) => { atContact = en.isIntersecting; upd(); }, { threshold: 0.15 }).observe(contact);
    }
  } else {
    $$(".step").forEach((s) => s.classList.add("is-on"));
  }
})();
