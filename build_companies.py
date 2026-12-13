"""Regenerate COMPANIES in personalize.js from comfort-call/outreach/company-content.json."""
import json, re, pathlib
here = pathlib.Path(__file__).parent
data = json.loads((here / "../../outreach/company-content.json").read_text(encoding="utf-8"))
base = {
  "premier-comfort": ("Premier Comfort Heating & Cooling", "Premier Comfort", "Barrhaven"),
  "kemptville-hvac": ("Kemptville Heating & AC", "Kemptville Heating", "Kemptville"),
  "dion-comfort": ("Dion Comfort Heating & Cooling", "Dion Comfort", "Ottawa"),
  "caron-heating": ("Caron Heating & Cooling", "Caron Heating", "Orleans"),
  "mckieran": ("McKieran Heating & Cooling", "McKieran Heating", "Orleans"),
  "mjk-heating": ("MJK Heating & Cooling", "MJK Heating", "Stittsville"),
  "climate-keepers": ("Climate Keepers Heating & Cooling", "Climate Keepers", "Ottawa"),
  "mannion": ("Mannion Plumbing and Heating", "Mannion", "Manotick"),
  "comfortrama": ("Comfortrama Heating & Cooling", "Comfortrama", "Ottawa"),
  "advanced-hvac": ("Advanced HVAC Inc.", "Advanced HVAC", "Ottawa"),
}
SKIP_LOGO = {"kemptville-hvac"}  # their "logo" is a photo of a road sign
out = {}
for slug, (name, short, city) in base.items():
    d = data.get(slug, {})
    digits = re.sub(r"\D", "", d.get("phone") or "")[-10:]
    acc = d.get("accent")
    out[slug] = {
        "name": name, "short": short, "city": city,
        "phone": f"({digits[:3]}) {digits[3:6]}-{digits[6:]}", "tel": "+1" + digits,
        "accent": acc if acc and acc.startswith("#") else None,
        "logo": None if slug in SKIP_LOGO else d.get("logo"),
        "tagline": d.get("tagline"), "about": d.get("about"),
        "services": d.get("services") or None, "areas": d.get("areas") or None,
        "since": d.get("since"), "certs": d.get("certs") or None,
    }
# batch 2 (outside Ottawa): names/city come from the content file, colours from their logos
SKIP_LOGO2 = {"northland-home-comfort"}  # white "light" logo, invisible on the logo plate
b2, cols = {}, {}
for n in range(2, 10):
    f = here / f"../../outreach/company-content-batch{n}.json"
    if not f.exists(): continue
    b2.update(json.loads(f.read_text(encoding="utf-8")))
    c = here / f"../../outreach/batch{n}_colours.json"
    if c.exists(): cols.update(json.loads(c.read_text(encoding="utf-8")))
for slug, d in b2.items():
    digits = re.sub(r"\D", "", d.get("phone") or "")[-10:]
    acc = d.get("accent") if (d.get("accent") or "").startswith("#") else cols.get(slug)
    out[slug] = {
        "name": d["name"], "short": d.get("short") or d["name"], "city": d.get("city"),
        "phone": f"({digits[:3]}) {digits[3:6]}-{digits[6:]}", "tel": "+1" + digits,
        "accent": acc, "logo": None if slug in SKIP_LOGO2 else d.get("logo"),
        "tagline": d.get("tagline"), "about": d.get("about"),
        "services": d.get("services") or None, "areas": d.get("areas") or None,
        "since": d.get("since"), "certs": d.get("certs") or None,
    }
RATINGS = json.loads((here / "../../outreach/google-ratings.json").read_text(encoding="utf-8"))
for k in out: out[k]["rating"] = RATINGS.get(k)
NOTE = re.compile(r"\s*\((?:per |no |their |names inferred|logo on site)[^)]*\)", re.I)
def clean(v):
    if isinstance(v, str): return NOTE.sub("", v).strip()
    if isinstance(v, list): return [clean(x) for x in v]
    return v
out = {k: {f: clean(x) for f, x in v.items()} for k, v in out.items()}
js = (here / "personalize.js").read_text(encoding="utf-8")
js = re.sub(r"var COMPANIES = \{.*?\};", "var COMPANIES = " + json.dumps(out, ensure_ascii=False, indent=1) + ";", js, count=1, flags=re.S)
(here / "personalize.js").write_text(js, encoding="utf-8")
(here / "companies.js").write_text("var COMPANIES = " + json.dumps(out, ensure_ascii=False) + ";\n", encoding="utf-8")
print("companies:", len(out)); [print(k, v["accent"], bool(v["logo"]), v["since"]) for k, v in out.items()]
