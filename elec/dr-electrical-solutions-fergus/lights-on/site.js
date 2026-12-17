/* The house lights up with scroll (--lit follows progress) or instantly with the switch. Without JS the lit photo is shown. */
(function () {
  "use strict";
  var night = document.querySelector(".night");
  var toggle = document.querySelector(".toggle");
  var top = document.querySelector(".top");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var forced = null; // null = follow scroll, true/false = user flipped the switch

  function setLit(v) {
    night.style.setProperty("--lit", v.toFixed(3));
    var on = v > 0.5;
    toggle.setAttribute("aria-checked", on ? "true" : "false");
    toggle.setAttribute("aria-label", on ? "Turn the lights off" : "Turn the lights on");
  }
  function update() {
    var r = night.getBoundingClientRect();
    var vh = window.innerHeight;
    var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    night.style.setProperty("--p", reduce ? "0" : p.toFixed(4));
    if (forced === null) setLit(p > 0.18 ? 1 : 0);
    if (top) top.classList.toggle("is-paper", r.bottom < 70);
  }
  if (night && toggle) {
    setLit(0);
    toggle.addEventListener("click", function () {
      forced = toggle.getAttribute("aria-checked") !== "true";
      setLit(forced ? 1 : 0);
    });
    var ticking = false;
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); } }, { passive: true });
    window.addEventListener("resize", update);
    update();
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
