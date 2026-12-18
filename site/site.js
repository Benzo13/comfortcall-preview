(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* ---------- Lettering: fire, snow, air ---------- */
  const STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1v18M2.2 5.5l15.6 9M2.2 14.5l15.6-9M10 4l-2-2M10 4l2-2M10 16l-2 2M10 16l2 2"/></svg>';
  function decorate(el) {
    if (el.dataset.done || reduce) return;
    el.dataset.done = "1";
    const kind = el.dataset.fx, len = el.textContent.trim().length;
    const add = (cls, css, html) => { const i = document.createElement("i"); i.className = cls; i.setAttribute("aria-hidden", "true"); i.style.cssText = css; if (html) i.innerHTML = html; el.appendChild(i); };
    if (kind === "fire") {
      const n = Math.max(4, Math.round(len * 1.2));
      for (let k = 0; k < n; k++) add("tongue", `left:${(k + 0.5) / n * 96}%;--d:${rnd(.5, 1.1).toFixed(2)}s;--dl:${rnd(0, .8).toFixed(2)}s;--sk:${rnd(-10, 10).toFixed(1)}deg;height:${rnd(.3, .5).toFixed(2)}em`);
      for (let k = 0; k < Math.max(3, len); k++) add("ember", `left:${rnd(5, 95).toFixed(1)}%;--d:${rnd(1.2, 2.4).toFixed(2)}s;--dl:${rnd(0, 2.4).toFixed(2)}s;--dx:${rnd(-14, 14).toFixed(0)}px`);
    } else if (kind === "snow") {
      for (let k = 0; k < Math.max(5, Math.round(len * 1.5)); k++) add("flake", `left:${rnd(0, 100).toFixed(1)}%;--s:${rnd(2, 5).toFixed(1)}px;--d:${rnd(2.4, 4.6).toFixed(2)}s;--dl:${rnd(0, 4).toFixed(2)}s;--dx:${rnd(-10, 10).toFixed(0)}px`);
      for (let k = 0; k < Math.max(1, Math.round(len / 4)); k++) add("flake flake--star", `left:${rnd(5, 95).toFixed(1)}%;--s:${rnd(8, 13).toFixed(0)}px;--d:${rnd(3.5, 5.5).toFixed(2)}s;--dl:${rnd(0, 4).toFixed(2)}s;--dx:${rnd(-8, 8).toFixed(0)}px`, STAR);
    } else if (kind === "air") {
      const txt = el.textContent; el.textContent = "";
      const sr = document.createElement("span"); sr.className = "sr"; sr.textContent = txt; sr.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"; el.appendChild(sr);
      [...txt].forEach((c, k) => { const s = document.createElement("span"); s.className = "ch"; s.setAttribute("aria-hidden", "true"); s.textContent = c === " " ? " " : c; s.style.setProperty("--dl", (k * .09).toFixed(2) + "s"); el.appendChild(s); });
      const ys = ["18%", "48%", "72%"];
      ys.forEach((y, k) => add("wisp", `--y:${y}`, `<svg class="wisp" aria-hidden="true" viewBox="0 0 200 20" preserveAspectRatio="none" style="--y:${y};--d:${rnd(2.4, 3.4).toFixed(2)}s;--dl:${(k * .8).toFixed(2)}s"><path pathLength="250" d="M0 12 C40 2, 70 18, 110 9 S170 4, 200 11"/></svg>`));
      el.querySelectorAll("i.wisp").forEach(i => { const svg = i.firstChild; i.replaceWith(svg); });
    }
  }
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("fx--off", !e.isIntersecting)), { rootMargin: "80px" }) : null;
  function fx(root) { root.querySelectorAll(".fx[data-fx]").forEach(el => { decorate(el); io && io.observe(el); }); }
  fx(document);

  /* ---------- Turntable ---------- */
  const N = 60, seqs = { furnace: [], ac: [] };
  const load = k => { for (let i = 0; i < N; i++) { const im = new Image(); im.decoding = "async"; im.src = `../spin/frames/${k}/${String(i + 1).padStart(3, "0")}.webp`; seqs[k][i] = im; } };
  load("furnace"); setTimeout(() => load("ac"), 600);
  const cv = document.getElementById("gl"), cx = cv.getContext("2d");
  const steps = [...document.querySelectorAll(".spin .step")], spin = document.querySelector(".spin");
  const big = document.getElementById("bigword");
  let W = 0, H = 0, cur = { seq: "furnace", f: 0 }, last = "", word = "HEAT", active = true;
  function size() { const d = Math.min(devicePixelRatio || 1, 2); W = cv.width = Math.round(innerWidth * d); H = cv.height = Math.round(innerHeight * d); last = ""; }
  function target() {
    const y = innerHeight * 0.5; let i = 0;
    const tops = steps.map(s => s.getBoundingClientRect().top);
    for (let k = 0; k < steps.length; k++) if (tops[k] <= y) i = k;
    const a = steps[i], b = steps[i + 1] || a;
    const t = b === a ? 0 : Math.min(1, Math.max(0, (y - tops[i]) / (tops[i + 1] - tops[i])));
    const pa = +a.dataset.p, pb = b.dataset.seq === a.dataset.seq ? +b.dataset.p : pa;
    return { seq: a.dataset.seq, p: pa + (pb - pa) * t, word: a.dataset.word };
  }
  function setWord(w) {
    if (w === word) return; word = w;
    const kind = w === "COOL" ? "snow" : "fire";
    big.innerHTML = `<span class="fx fx-${kind}" data-fx="${kind}">${w}</span>`; fx(big);
  }
  function draw() {
    if (active) {
      const T = target();
      if (T.seq !== cur.seq) cur = { seq: T.seq, f: T.p * (N - 1) };
      const goal = T.p * (N - 1); cur.f += reduce ? goal - cur.f : (goal - cur.f) * 0.16;
      setWord(T.word);
      const idx = Math.max(0, Math.min(N - 1, Math.round(cur.f))), im = seqs[cur.seq][idx], key = cur.seq + idx + W + "x" + H;
      if (im && im.complete && im.naturalWidth && key !== last) {
        last = key; cx.clearRect(0, 0, W, H);
        const wide = innerWidth >= 900;
        const s = wide ? H / im.naturalHeight * 0.98 : Math.min(W / im.naturalWidth * 1.05, H * 0.56 / im.naturalHeight);
        const w = im.naturalWidth * s, h = im.naturalHeight * s;
        const x = (wide ? W * 0.64 : W * 0.5) - w / 2, yy = wide ? (H - h) / 2 : H * 0.08;
        cx.drawImage(im, x, yy, w, h);
      }
    }
    requestAnimationFrame(draw);
  }
  if ("IntersectionObserver" in window) new IntersectionObserver(es => { active = es[0].isIntersecting; }).observe(spin);
  addEventListener("resize", size); size(); requestAnimationFrame(draw);

  /* ---------- Reveal on scroll ---------- */
  const rv = document.querySelectorAll("[data-r]");
  if (reduce || !("IntersectionObserver" in window)) rv.forEach(e => e.classList.add("in"));
  else { const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" }); rv.forEach(e => ro.observe(e)); }

  const top = document.querySelector(".top"), svc = document.getElementById("services");
  const solid = () => top.classList.toggle("is-solid", svc.getBoundingClientRect().top < 80);
  addEventListener("scroll", solid, { passive: true }); solid();

  /* ---------- Company details ---------- */
  const B = window.BRAND;
  const tel = B && B.tel ? B.tel : "+16135550142";
  document.querySelectorAll("[data-sms]").forEach(a => a.setAttribute("href", "sms:" + tel));
  if (B && Array.isArray(B.areas) && B.areas.length) {
    const ul = document.getElementById("areas"); ul.textContent = "";
    B.areas.forEach(a => { const li = document.createElement("li"); li.textContent = a; ul.appendChild(li); });
  }
  if (B && B.financing) document.querySelectorAll("[data-brand='financing']").forEach(e => e.hidden = false);

  /* ---------- Booking form (demo: shows a confirmation) ---------- */
  const form = document.getElementById("form"), done = document.getElementById("done");
  form.addEventListener("submit", e => {
    e.preventDefault(); let ok = true;
    form.querySelectorAll("[required]").forEach(f => { const bad = !f.value.trim(); f.setAttribute("aria-invalid", bad); if (bad && ok) { f.focus(); ok = false; } });
    if (ok) { done.hidden = false; form.querySelector("button").disabled = true; }
  });
})();
