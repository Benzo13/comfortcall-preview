/* Showcase template: per-company personalisation, system carousel, particle field. */
(function () {
  "use strict";
  var SYSTEMS = [
    { key: "furnace", word: "POWER", name: "Panel upgrades", line: "Room for everything.", desc: "100A to 200A service upgrades, new panels and breakers.", img: "img/panel.webp", alt: "A residential 200 amp breaker panel with the door open", fx: "spark" },
    { key: "ac", word: "CHARGE", name: "EV chargers", line: "Full by morning.", desc: "Level 2 chargers installed in your garage or driveway.", img: "img/ev.webp", alt: "A wall-mounted Level 2 EV charger", fx: "drift" },
    { key: "heatpump", word: "LIGHT", name: "Pot lights", line: "Every room, brighter.", desc: "Slim LED pot lights, dimmers and lighting layouts.", img: "img/pot.webp", alt: "A slim LED pot light", fx: "dust" },
    { key: "thermostat", word: "SMART", name: "Smart switches", line: "Lights from your phone.", desc: "Smart switches, dimmers and outlets, installed and set up.", img: "img/switch.webp", alt: "A smart light switch on a white wall plate", fx: "spark" }
  ];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- personalisation ---------- */
  var slug = new URLSearchParams(location.search).get("c");
  var co = slug && window.COMPANIES && Object.prototype.hasOwnProperty.call(COMPANIES, slug) ? COMPANIES[slug] : null;
  function esc(s) { var d = document.createElement("div"); d.textContent = s == null ? "" : String(s); return d.innerHTML; }
  function hexToRgb(h) { var m = /^#?([0-9a-f]{6})$/i.exec(h || ""); if (!m) return null; var n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function lum(rgb) { var a = rgb.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  function lift(rgb, t) { return rgb.map(function (v) { return Math.round(v + (255 - v) * t); }); }
  function css(rgb, a) { return "rgb(" + rgb.join(" ") + (a != null ? " / " + a : "") + ")"; }
  function first(s, max) { if (!s) return ""; var t = String(s).split(/(?<=[.!?])\s/)[0]; return t.length > max ? t.slice(0, max).replace(/\s+\S*$/, "") + "…" : t; }

  if (co) {
    var acc = hexToRgb(co.accent);
    if (acc) {
      while (lum(acc) < 0.12) acc = lift(acc, 0.18);
      var root = document.documentElement.style;
      root.setProperty("--color-accent", css(acc));
      root.setProperty("--color-accent-2", css(lift(acc, 0.16)));
      root.setProperty("--color-accent-ink", lum(acc) > 0.35 ? "rgb(20 20 24)" : "rgb(255 255 255)");
      root.setProperty("--color-glow", css(acc, 0.55));
    }
    document.title = co.short + ": electricians in " + (co.city || "your area");
    $$("[data-brand='short']").forEach(function (el) { el.textContent = co.short; });
    $$("[data-brand='name']").forEach(function (el) { el.textContent = co.name; });
    $$("[data-brand='city']").forEach(function (el) { el.textContent = co.city || "your area"; });
    $$("[data-brand='phone']").forEach(function (el) { el.textContent = co.phone; });
    $$("[data-tel]").forEach(function (el) { el.setAttribute("href", "tel:" + co.tel); });
    if (co.logo) {
      var img = $("[data-brand='logo']");
      if (img) { img.src = co.logo; img.alt = co.short + " logo"; img.onload = function () { img.closest(".brand__plate").hidden = false; }; }
    }
    if (co.areas && co.areas.length) { var ul = $("[data-brand='areas']"); if (ul) ul.innerHTML = co.areas.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join(""); }
  }
  var r = co && co.rating;
  if (r) {
    var rt = $("[data-brand='rating']");
    if (rt) { rt.innerHTML = '<span class="rating__stars" aria-hidden="true">★★★★★</span><b>' + esc(r.stars) + "</b> from " + esc(r.count) + " Google reviews"; rt.hidden = false; }
    var big = $("[data-brand='bigrating']");
    if (big) { big.innerHTML = '<span class="about__num">' + esc(r.stars) + '</span><span class="about__stars" aria-hidden="true">★★★★★</span><span class="about__label">from ' + esc(r.count) + " Google reviews</span>"; big.hidden = false; }
  }
  if (co) {
    var since = String(co.since || "").match(/\b(18|19|20)\d\d\b/);
    var sn = $("[data-brand='since']");
    if (since && sn) { sn.innerHTML = '<span class="about__num">' + esc(since[0]) + '</span><span class="about__label">the year we started</span>'; sn.hidden = false; }
    if (co.certs && co.certs.length) { var cl = $("[data-brand='certs']"); if (cl) { cl.innerHTML = co.certs.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join(""); cl.hidden = false; } }
    if (co.services && co.services.length) { var sl = $("[data-brand='services']"); if (sl) sl.innerHTML = co.services.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join(""); }
    var fin = (co.services || []).concat(co.certs || []).some(function (t) { return /financ/i.test(t); });
    if (fin) $$("[data-brand='financing']").forEach(function (el) { el.hidden = false; });
    if (co.areas && co.areas.length) $$(".review__who").forEach(function (el, i) { el.textContent = "Homeowner, " + co.areas[i % co.areas.length]; });
    var full = co.about ? String(co.about) : ""; if (full) $$("[data-brand='about']").forEach(function (el) { el.textContent = full; });
  }

  /* ---------- header goes solid once past the stage ---------- */
  var top = $(".top"), stg = $(".stage");
  if (top && stg && "IntersectionObserver" in window) new IntersectionObserver(function (es) { top.classList.toggle("is-solid", !es[0].isIntersecting); }, { rootMargin: "-80px 0px 0px 0px" }).observe(stg);

  /* ---------- menu ---------- */
  var tog = $(".nav__toggle"), list = $(".nav__list");
  if (tog && list) {
    tog.addEventListener("click", function () { var open = tog.getAttribute("aria-expanded") !== "true"; tog.setAttribute("aria-expanded", open ? "true" : "false"); list.classList.toggle("is-open", open); });
    $$("a", list).forEach(function (a) { a.addEventListener("click", function () { tog.setAttribute("aria-expanded", "false"); list.classList.remove("is-open"); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && list.classList.contains("is-open")) { tog.setAttribute("aria-expanded", "false"); list.classList.remove("is-open"); tog.focus(); } });
  }

  /* ---------- reviews carousel ---------- */
  (function () {
    var track = $("[data-reviews]"); if (!track) return;
    var timer = null, halted = false;
    function step(dir) { var card = track.querySelector(".review"); if (!card) return; var w = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 16); var max = track.scrollWidth - track.clientWidth - 4; var next = track.scrollLeft + dir * w; if (next > max + 2) next = 0; if (next < -2) next = max; track.scrollTo({ left: next, behavior: reduce ? "auto" : "smooth" }); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function halt() { halted = true; stop(); }
    $$("[data-rev]").forEach(function (b) { b.addEventListener("click", function () { halt(); step(+b.dataset.rev); }); });
    ["pointerdown", "wheel", "keydown", "focusin"].forEach(function (ev) { track.addEventListener(ev, halt, { passive: true }); });
    if (!reduce && "IntersectionObserver" in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting && timer === null && !halted) timer = setInterval(function () { if (!document.hidden) step(1); }, 5000); else if (!es[0].isIntersecting) stop(); }).observe(track);
  })();

  /* ---------- carousel ---------- */
  var stage = $(".stage"), word = $(".stage__word"), img0 = $(".stage__img");
  var nameEl = $(".stage__name"), lineEl = $(".stage__line"), descEl = $(".stage__desc");
  var tabs = $$(".picker__btn"), idx = 0, busy = false, auto = null;
  SYSTEMS.forEach(function (s) { var p = new Image(); p.src = s.img; });

  function show(i, user) {
    if (busy || i === idx) return;
    if (user) stopAuto();
    busy = true; idx = (i + SYSTEMS.length) % SYSTEMS.length;
    var s = SYSTEMS[idx];
    tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === idx ? "true" : "false"); t.tabIndex = k === idx ? 0 : -1; });
    stage.classList.add("is-out");
    setTimeout(function () {
      stage.dataset.theme = s.key; word.textContent = s.word;
      img0.src = s.img; img0.alt = s.alt;
      nameEl.textContent = s.name; lineEl.textContent = s.line; descEl.textContent = s.desc;
      fx.set(s.fx);
      requestAnimationFrame(function () { stage.classList.remove("is-out"); busy = false; });
    }, reduce ? 0 : 230);
  }
  tabs.forEach(function (t, k) {
    t.addEventListener("click", function () { show(k, true); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); var n = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length; show(n, true); tabs[n].focus(); }
    });
  });
  // swipe
  var x0 = null, y0 = null;
  stage.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) show(idx + (dx < 0 ? 1 : -1), true);
  }, { passive: true });
  function stopAuto() { if (auto) { clearInterval(auto); auto = null; } }
  if (!reduce) auto = setInterval(function () { if (!document.hidden) show(idx + 1, false); }, 6500);

  // lineup cards preselect the form
  $$("[data-pick]").forEach(function (a) { a.addEventListener("click", function () { var sel = $(".form select"); if (sel) sel.value = a.dataset.pick; }); });

  /* ---------- particles ---------- */
  var fx = (function () {
    var cv = $(".stage__fx"), ctx = cv && cv.getContext("2d"), W = 0, H = 0, dpr = 1, P = [], mode = "spark", raf = 0;
    var STYLE = {
      spark: { n: 54, col: [150, 210, 255], up: true, sz: [0.8, 2.4], sp: [0.4, 1.4], glow: 1 },
      embers: { n: 46, col: [255, 140, 60], up: true, sz: [1.2, 3.2], sp: [0.3, 1.1], glow: 1 },
      snow:   { n: 70, col: [235, 245, 255], up: false, sz: [1.2, 3.4], sp: [0.25, 0.8], glow: 0 },
      drift:  { n: 50, col: [190, 255, 235], up: true, sz: [1, 2.6], sp: [0.15, 0.5], glow: 0.6 },
      dust:   { n: 40, col: [255, 215, 130], up: true, sz: [0.8, 2.2], sp: [0.1, 0.35], glow: 0.8 }
    };
    function rnd(a, b) { return a + Math.random() * (b - a); }
    function make(st, anywhere) { return { x: rnd(0, W), y: anywhere ? rnd(0, H) : (st.up ? H + 10 : -10), r: rnd(st.sz[0], st.sz[1]) * dpr, v: rnd(st.sp[0], st.sp[1]) * dpr, w: rnd(0, Math.PI * 2), a: rnd(0.35, 0.95) }; }
    function size() { if (!cv) return; dpr = Math.min(window.devicePixelRatio || 1, 2); W = cv.width = cv.clientWidth * dpr; H = cv.height = cv.clientHeight * dpr; }
    function seed() { var st = STYLE[mode]; P = []; for (var i = 0; i < st.n; i++) P.push(make(st, true)); }
    function tick() {
      var st = STYLE[mode]; ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i]; p.w += 0.02; p.x += Math.sin(p.w) * 0.4 * dpr; p.y += st.up ? -p.v : p.v;
        if (p.y < -12 || p.y > H + 12) P[i] = p = make(st, false);
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + st.col.join(",") + "," + p.a + ")";
        ctx.shadowBlur = st.glow ? 12 * dpr : 0; ctx.shadowColor = "rgba(" + st.col.join(",") + ",0.9)";
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }
    function start() { if (!ctx || reduce || raf) return; raf = requestAnimationFrame(tick); }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    if (ctx && !reduce) {
      size(); seed(); start();
      window.addEventListener("resize", function () { size(); seed(); });
      document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
      if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }).observe(cv);
    }
    return { set: function (m) { mode = m; if (ctx && !reduce) seed(); } };
  })();

  /* ---------- form (preview: not connected yet) ---------- */
  var form = $(".form");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;
    $$("input[required]", form).forEach(function (inp) { var bad = !inp.value.trim(); inp.setAttribute("aria-invalid", bad ? "true" : "false"); if (bad && ok) { inp.focus(); ok = false; } });
    var msg = $(".form__msg", form);
    if (!ok) { msg.textContent = "Add your name and phone so we can call you back."; return; }
    msg.textContent = "Preview only: on the live site this goes straight to your inbox and phone.";
  });
})();
