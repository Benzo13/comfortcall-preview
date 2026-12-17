/* Scroll progress (0..1) per scene, written to --p. Content is fully visible without this script. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var scenes = Array.prototype.slice.call(document.querySelectorAll("[data-scene]"));
  if (!reduce && scenes.length) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var vh = window.innerHeight;
      scenes.forEach(function (el) {
        var r = el.getBoundingClientRect();
        var span = Math.max(1, r.height - vh);
        var p = Math.min(1, Math.max(0, -r.top / span));
        el.style.setProperty("--p", p.toFixed(4));
      });
    };
    var ask = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    update();
  } else {
    scenes.forEach(function (el) { el.style.setProperty("--p", "1"); });
  }

  var form = document.querySelector(".form");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;
    form.querySelectorAll("input[required]").forEach(function (inp) {
      var bad = !inp.value.trim();
      inp.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad && ok) { inp.focus(); ok = false; }
    });
    form.querySelector(".form__msg").textContent = ok ? "Thanks. This is a preview, so nothing was sent." : "Add your name and phone so we can call you back.";
  });
})();
