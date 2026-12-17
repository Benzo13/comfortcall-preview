(() => {
  const N = 60, seqs = { furnace: [], ac: [] };
  for (const k of Object.keys(seqs)) for (let i = 0; i < N; i++) { const im = new Image(); im.decoding = "async"; im.src = `frames/${k}/${String(i + 1).padStart(3, "0")}.webp`; seqs[k].push(im); }
  const cv = document.getElementById("gl"), cx = cv.getContext("2d");
  const steps = [...document.querySelectorAll(".step")];
  const big = document.getElementById("bigword"), prog = document.getElementById("prog");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, cur = { seq: "furnace", f: 0 }, last = "";
  function size() { const d = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * d; H = cv.height = innerHeight * d; last = ""; }
  function target() {
    const y = scrollY + innerHeight * 0.5; let i = 0;
    for (let k = 0; k < steps.length; k++) if (steps[k].offsetTop <= y) i = k;
    const a = steps[i], b = steps[i + 1] || a;
    const t = b === a ? 0 : Math.min(1, Math.max(0, (y - a.offsetTop) / (b.offsetTop - a.offsetTop)));
    const pa = +a.dataset.p, pb = b.dataset.seq === a.dataset.seq ? +b.dataset.p : pa;
    return { seq: a.dataset.seq, p: pa + (pb - pa) * t, word: a.dataset.word ?? "HEAT" };
  }
  function draw() {
    const T = target();
    if (T.seq !== cur.seq) cur = { seq: T.seq, f: T.p * (N - 1) };
    const goal = T.p * (N - 1); cur.f += reduce ? goal - cur.f : (goal - cur.f) * 0.18;
    const idx = Math.round(cur.f), im = seqs[cur.seq][idx], key = cur.seq + idx + W;
    if (im && im.complete && im.naturalWidth && key !== last) {
      last = key; cx.fillStyle = "#0a0a0c"; cx.fillRect(0, 0, W, H);
      const wide = innerWidth >= 900, s = Math.max(wide ? H / im.naturalHeight : W / im.naturalWidth * 1.25, H / im.naturalHeight * (wide ? 1 : 0.62));
      const w = im.naturalWidth * s, h = im.naturalHeight * s;
      const x = wide ? W * 0.62 - w / 2 : (W - w) / 2, y = wide ? (H - h) / 2 : H * 0.36 - h / 2;
      cx.drawImage(im, x, y, w, h);
    }
    big.textContent = T.word || ""; big.style.opacity = T.word ? 1 : 0;
    prog.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
    requestAnimationFrame(draw);
  }
  addEventListener("resize", size); size(); requestAnimationFrame(draw);
})();
