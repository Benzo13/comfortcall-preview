/* Shared personalisation for the 3D demos: ?c=<slug> swaps in the company's name, phone, city and accent colour. */
(function () {
  var slug = new URLSearchParams(location.search).get("c");
  var co = slug && window.COMPANIES && Object.prototype.hasOwnProperty.call(COMPANIES, slug) ? COMPANIES[slug] : null;
  window.BRAND = co;
  if (!co) return;
  var q = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  q("[data-brand='short']").forEach(function (e) { e.textContent = co.short; });
  q("[data-brand='name']").forEach(function (e) { e.textContent = co.name; });
  q("[data-brand='city']").forEach(function (e) { e.textContent = co.city || "your area"; });
  q("[data-brand='phone']").forEach(function (e) { e.textContent = co.phone; });
  q("[data-tel]").forEach(function (e) { e.setAttribute("href", "tel:" + co.tel); });
  var m = /^#?([0-9a-f]{6})$/i.exec(co.accent || "");
  if (m) {
    var n = parseInt(m[1], 16), rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    var lum = function (c) { return c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (a, v, i) { return a + v * [0.2126, 0.7152, 0.0722][i]; }, 0); };
    while (lum(rgb) < 0.12) rgb = rgb.map(function (v) { return Math.round(v + (255 - v) * 0.18); });
    document.documentElement.style.setProperty("--accent", "rgb(" + rgb.join(" ") + ")");
    document.documentElement.style.setProperty("--accent-ink", lum(rgb) > 0.35 ? "rgb(18 18 20)" : "rgb(255 255 255)");
  }
  document.title = co.short + ": " + document.title.split(": ").pop();
})();
