/* Per-prospect preview: site/?c=<slug> swaps in that company's name and phone.
   Without ?c (or with an unknown slug) the page stays the Hearthline demo.
   Add one entry per prospect. phone = display text, tel = digits for the link. */
var COMPANIES = {
  "premier-comfort":  { name: "Premier Comfort Heating & Cooling", short: "Premier Comfort", phone: "(613) 880-2754", tel: "+16138802754" },
  "kemptville-hvac":  { name: "Kemptville Heating & AC", short: "Kemptville Heating", phone: "(613) 867-3838", tel: "+16138673838" },
  "dion-comfort":     { name: "Dion Comfort Heating & Cooling", short: "Dion Comfort", phone: "(613) 301-1333", tel: "+16133011333" },
  "caron-heating":    { name: "Caron Heating & Cooling", short: "Caron Heating", phone: "(613) 298-7356", tel: "+16132987356" },
  "mckieran":         { name: "McKieran Heating & Cooling", short: "McKieran Heating", phone: "(613) 510-1350", tel: "+16135101350" },
  "mjk-heating":      { name: "MJK Heating & Cooling", short: "MJK Heating", phone: "(613) 282-9309", tel: "+16132829309" },
  "climate-keepers":  { name: "Climate Keepers Heating & Cooling", short: "Climate Keepers", phone: "(613) 974-2899", tel: "+16139742899" },
  "mannion":          { name: "Mannion Plumbing and Heating", short: "Mannion Heating", phone: "(613) 745-7135", tel: "+16137457135" },
  "comfortrama":      { name: "Comfortrama Heating & Cooling", short: "Comfortrama", phone: "(613) 422-2939", tel: "+16134222939" },
  "advanced-hvac":    { name: "Advanced HVAC Inc.", short: "Advanced HVAC", phone: "(613) 833-9963", tel: "+16138339963" }
};

(function () {
  var slug = new URLSearchParams(location.search).get("c");
  var co = slug && Object.prototype.hasOwnProperty.call(COMPANIES, slug) ? COMPANIES[slug] : null;
  if (!co) return;
  function apply() {
    document.querySelectorAll('[data-brand="short"]').forEach(function (el) { el.textContent = co.short; });
    document.querySelectorAll('[data-brand="phone"]').forEach(function (el) { el.textContent = co.phone; });
    document.querySelectorAll("[data-tel]").forEach(function (el) { el.setAttribute("href", "tel:" + co.tel); });
    document.querySelectorAll('[data-brand="note"]').forEach(function (el) {
      el.textContent = "A preview made for " + co.name + " by Comfort Call. Footage and photographs are AI-generated; your own photos, services and details go in before launch.";
    });
    document.title = co.short + ": furnace repair and tune-ups in Ottawa";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
})();
