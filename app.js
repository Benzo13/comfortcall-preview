// Scroll-scrubbed window: 204 frames, drawn to canvas by scroll progress. Static page stays if motion is reduced.
(() => {
  const FRAMES = 204;
  const journey = document.querySelector('.journey');
  const canvas = document.querySelector('.window__canvas');
  const chapters = [...document.querySelectorAll('.chapter')];
  const marks = [...document.querySelectorAll('.journey__marks li')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (journey && canvas && !reduce.matches) {
    const ctx = canvas.getContext('2d');
    const imgs = new Array(FRAMES);
    const src = (i) => `frames/f${String(i + 1).padStart(3, '0')}.webp`;
    let current = -1, ticking = false;

    const nearestLoaded = (i) => {
      for (let d = 0; d < FRAMES; d++) {
        const a = imgs[i - d], b = imgs[i + d];
        if (a && a.complete && a.naturalWidth) return a;
        if (b && b.complete && b.naturalWidth) return b;
      }
      return null;
    };
    const draw = (i) => {
      const im = nearestLoaded(i);
      if (!im) return;
      const cw = canvas.width, ch = canvas.height, iw = im.naturalWidth, ih = im.naturalHeight;
      const s = Math.max(cw / iw, ch / ih), dw = iw * s, dh = ih * s;
      ctx.drawImage(im, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };
    const fit = () => {
      const d = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
      if (w && h && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; if (current >= 0) draw(current); }
    };
    const load = (i) => new Promise((res) => {
      if (imgs[i]) return res();
      const im = new Image();
      im.decoding = 'async';
      im.onload = im.onerror = () => { if (i === current) draw(i); res(); };
      im.src = src(i);
      imgs[i] = im;
    });

    const progress = () => {
      const r = journey.getBoundingClientRect();
      const span = journey.offsetHeight - window.innerHeight;
      return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
    };
    const wide = window.matchMedia('(min-width: 60rem)');
    const update = () => {
      ticking = false;
      const p = progress();
      const i = Math.min(FRAMES - 1, Math.round(p * (FRAMES - 1)));
      if (i !== current) { current = i; draw(i); }
      let on = 0;
      chapters.forEach((c, k) => { if (p >= parseFloat(c.dataset.from)) on = k; }); if (p > 0.04 && chapters.length === 1 && !wide.matches) on = -1;
      chapters.forEach((c, k) => c.classList.toggle('is-on', k === on));
      marks.forEach((m, k) => m.classList.toggle('is-done', k <= Math.floor(p * marks.length)));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

    // first frame, then a coarse pass (every 6th), then the rest
    load(0).then(() => {
      journey.classList.add('is-scrub');
      fit();
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', () => { fit(); onScroll(); });
      const order = [];
      for (let i = 6; i < FRAMES; i += 6) order.push(i);
      for (let i = 1; i < FRAMES; i++) if (i % 6) order.push(i);
      let n = 0;
      const pump = () => { const batch = order.slice(n, n + 8); n += 8; if (batch.length) Promise.all(batch.map(load)).then(pump); };
      pump();
    });

    reduce.addEventListener('change', (e) => { if (e.matches) { journey.classList.remove('is-scrub'); chapters.forEach((c) => c.classList.add('is-on')); } });
  }

  // nav turns solid once the journey has scrolled past
  const nav = document.querySelector('.nav');
  if (nav && journey) {
    const solid = () => nav.classList.toggle('is-solid', journey.getBoundingClientRect().bottom < nav.offsetHeight + 1);
    window.addEventListener('scroll', solid, { passive: true });
    solid();
  }

  // service links preselect the booking reason
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-issue]');
    if (!a) return;
    const r = document.querySelector(`.chips input[value="${a.dataset.issue}"]`);
    if (r) r.checked = true;
  });

  // booking form: not connected to anything yet
  const form = document.querySelector('form[data-endpoint]');
  if (form) {
    const help = form.querySelector('[aria-live]');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = [...form.querySelectorAll('input[required]')].find((el) => !el.checkValidity());
      form.querySelectorAll('input[required]').forEach((el) => el.toggleAttribute('aria-invalid', !el.checkValidity()));
      if (bad) {
        bad.setAttribute('aria-describedby', help.id);
        help.textContent = bad.type === 'tel' ? 'That number looks short. Include the area code, like 613 555 0142.' : 'Add your name so we know who to ask for.';
        bad.focus();
        return;
      }
      if (!form.dataset.endpoint) { help.textContent = 'Nothing was sent: this demo form is not connected yet. Call the number instead.'; return; }
      fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form) })
        .then((r) => { help.textContent = r.ok ? 'Got it. We will call you back to set a time.' : 'That did not go through. Try again, or call us.'; })
        .catch(() => { help.textContent = 'That did not go through. Try again, or call us.'; });
    });
  }
})();

// reviews carousel: buttons, plus a slow auto-advance that stops on interaction or reduced motion
(() => {
  const track = document.querySelector('[data-reviews]');
  if (!track) return;
  const step = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 16 : 300);
  const go = (dir) => {
    const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    if (dir > 0 && end) track.scrollTo({ left: 0 }); else track.scrollBy({ left: dir * step() });
  };
  document.querySelectorAll('[data-rev]').forEach((b) => b.addEventListener('click', () => { stop(); go(+b.dataset.rev); }));
  let timer = null;
  const stop = () => { clearInterval(timer); timer = null; };
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    timer = setInterval(() => go(1), 5000);
    ['pointerdown', 'wheel', 'focusin', 'touchstart'].forEach((e) => track.addEventListener(e, stop, { passive: true }));
  }
})();

// section reveals: fade up once as each block enters (content visible without JS)
(() => {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  const els = document.querySelectorAll('.trust__row, .services .section-head, .svc, .sign, .reviews__head, .review, .tuneup__grid, .area .section-head, .area__list');
  els.forEach((el) => el.setAttribute('data-reveal', ''));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((el, i) => { el.style.transitionDelay = (el.matches('.svc, .sign, .review') ? (i % 3) * 80 : 0) + 'ms'; io.observe(el); });
})();

// default demo cards: same icons as personalised ones
document.querySelectorAll('.svc[data-icon]').forEach((li) => {
  const h = li.querySelector('h3');
  if (h && window.__svcIcon) li.insertAdjacentHTML('afterbegin', window.__svcIcon(h.textContent));
});
