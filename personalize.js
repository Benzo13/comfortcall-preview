/* Per-prospect preview: site/?c=<slug> renders that company's real details
   (name, phone, logo, brand colour, services, areas, facts) into the template.
   Without ?c, or with an unknown slug, the page stays the Hearthline demo.
   COMPANIES is generated from comfort-call/outreach/company-content.json by build_companies.py. */
var COMPANIES = {
 "premier-comfort": {
  "name": "Premier Comfort Heating & Cooling",
  "short": "Premier Comfort",
  "city": "Barrhaven",
  "phone": "(613) 880-2754",
  "tel": "+16138802754",
  "accent": null,
  "logo": null,
  "tagline": null,
  "about": null,
  "services": null,
  "areas": [
   "Barrhaven",
   "Manotick",
   "Kanata",
   "Orleans",
   "Rockland"
  ],
  "since": null,
  "certs": null
 },
 "kemptville-hvac": {
  "name": "Kemptville Heating & AC",
  "short": "Kemptville Heating",
  "city": "Kemptville",
  "phone": "(613) 867-3838",
  "tel": "+16138673838",
  "accent": "#5699D0",
  "logo": null,
  "tagline": "Heating - Cooling - Hot Water. 100% locally owned and operated!",
  "about": "A locally owned HVAC company on Rideau River Rd in Kemptville, focused on residential (and light commercial) heating, cooling and hot water. Licensed technicians service all makes and models, with 24-hour emergency service and service plans.",
  "services": [
   "Furnace repair and installation",
   "Air conditioners",
   "Water heaters and tankless",
   "Boilers",
   "Furnace cleaning",
   "Maintenance plans",
   "Gas piping",
   "24-hour emergency service"
  ],
  "areas": [
   "Kemptville"
  ],
  "since": null,
  "certs": [
   "BBB accredited since 2013 (A+ rating)",
   "Fully licensed technicians",
   "Bryant equipment (furnaces and AC)"
  ]
 },
 "dion-comfort": {
  "name": "Dion Comfort Heating & Cooling",
  "short": "Dion Comfort",
  "city": "Ottawa",
  "phone": "(613) 301-1333",
  "tel": "+16133011333",
  "accent": "#1768E6",
  "logo": "https://dioncomfort.com/wp-content/uploads/2021/08/site-logo-alt.png",
  "tagline": "Your trusted Ottawa HVAC team.",
  "about": "Dion Comfort Heating & Cooling installs, services and offers service plans for heating, cooling and ventilation across Ottawa. Owner Frank Dion's team calls itself Ottawa's one-stop shop for HVAC, with fair, competitive pricing.",
  "services": [
   "Furnaces",
   "Air conditioners",
   "Heat pumps",
   "Water heaters",
   "Fireplaces",
   "Plumbing",
   "Commercial HVAC",
   "24/7 emergency HVAC"
  ],
  "areas": [
   "Ottawa",
   "Gloucester",
   "Orleans",
   "Navan",
   "Barrhaven",
   "Greely",
   "Nepean",
   "Westboro",
   "Kanata",
   "Vanier",
   "Stittsville"
  ],
  "since": null,
  "certs": [
   "Rheem partner"
  ]
 },
 "caron-heating": {
  "name": "Caron Heating & Cooling",
  "short": "Caron Heating",
  "city": "Orleans",
  "phone": "(613) 298-7356",
  "tel": "+16132987356",
  "accent": "#112165",
  "logo": "https://caronheating-cooling.com/wp-content/uploads/2024/01/NEWEST-LOGO.jpg",
  "tagline": "Your friendly local Commercial & Residential HVAC Company.",
  "about": "Caron Heating & Cooling is an Orleans-based HVAC company run by Patrick Caron, serving homes and businesses. They install, maintain and repair heating, cooling and air quality systems using brands they trust.",
  "services": [
   "Air conditioning",
   "Furnaces",
   "Heat pumps",
   "Boilers",
   "Fireplaces",
   "Water heaters and tankless",
   "Air quality solutions",
   "PTAC units"
  ],
  "areas": [
   "Orleans",
   "Rockland",
   "Cumberland",
   "Ottawa"
  ],
  "since": null,
  "certs": null
 },
 "mckieran": {
  "name": "McKieran Heating & Cooling",
  "short": "McKieran Heating",
  "city": "Orleans",
  "phone": "(613) 510-1350",
  "tel": "+16135101350",
  "accent": "#2D5689",
  "logo": "https://www.mckieran.com/wp-content/uploads/2021/04/mckieran-logo.jpeg",
  "tagline": "Heating and Cooling Experts. Bringing comfort to you and your family.",
  "about": "A family-owned Orleans heating and cooling company working on natural gas equipment since 2005. They promise upfront pricing, set appointment times and a satisfaction guarantee on installs and repairs.",
  "services": [
   "Furnace repair and installation",
   "Air conditioning",
   "Water heaters",
   "Gas fireplaces",
   "Gas piping",
   "BBQ and gas stove connections",
   "Pool heaters",
   "Gas dryer connection"
  ],
  "areas": [
   "Orleans",
   "Kanata",
   "Barrhaven",
   "Nepean",
   "Gloucester",
   "Calabogie"
  ],
  "since": "2005",
  "certs": [
   "TSSA certified",
   "Fully insured"
  ]
 },
 "mjk-heating": {
  "name": "MJK Heating & Cooling",
  "short": "MJK Heating",
  "city": "Stittsville",
  "phone": "(613) 282-9309",
  "tel": "+16132829309",
  "accent": null,
  "logo": "https://www.mjkheatingcooling.com/wp-content/uploads/2020/02/MJK_Logo_350.png",
  "tagline": "Heating & Cooling Specialists. Factory Authorized Bryant Dealer.",
  "about": "A family-owned heating and cooling company in Stittsville that specializes in custom-home installations plus service for all heating and cooling needs. The team has over 70 years of combined experience.",
  "services": [
   "Furnaces",
   "Air conditioners",
   "Ductless systems",
   "Heat pumps",
   "Boilers",
   "Hot water heaters",
   "Gas fireplaces",
   "Humidifiers and HRV"
  ],
  "areas": [
   "Stittsville and surrounding areas"
  ],
  "since": null,
  "certs": [
   "Factory Authorized Bryant Dealer",
   "Licensed technicians"
  ]
 },
 "climate-keepers": {
  "name": "Climate Keepers Heating & Cooling",
  "short": "Climate Keepers",
  "city": "Ottawa",
  "phone": "(613) 974-2899",
  "tel": "+16139742899",
  "accent": "#CF961C",
  "logo": "https://climatekeepers.ca/wp-content/uploads/2026/01/climatekeepers-logo.png",
  "tagline": "24/7 Emergency Service - We'll Bee There!",
  "about": "A family-owned Ottawa HVAC company started in 2021 (their about page says 2020) to focus on energy-efficient systems sized right for each home. Their techs have over 15 years of experience and they also help with heat pump rebates.",
  "services": [
   "Furnace installation and repair",
   "AC installation and repair",
   "Heat pumps",
   "Water heaters and tankless",
   "Maintenance plans",
   "Commercial HVAC",
   "Rebate guidance",
   "24/7 emergency service"
  ],
  "areas": [
   "Ottawa",
   "Almonte",
   "Bells Corners",
   "Arnprior",
   "Carleton Place",
   "Kanata",
   "Barrhaven",
   "Renfrew",
   "Carp",
   "Stittsville",
   "Nepean",
   "Orléans"
  ],
  "since": "2021",
  "certs": [
   "TSSA certified",
   "ESA registered",
   "BBB accredited (A+)"
  ]
 },
 "mannion": {
  "name": "Mannion Plumbing and Heating",
  "short": "Mannion",
  "city": "Manotick",
  "phone": "(613) 745-7135",
  "tel": "+16137457135",
  "accent": "#F68624",
  "logo": "https://mannionhpac.com/wp-content/themes/hvac6/images/logo.png",
  "tagline": "The Perfect Temperature All the Time",
  "about": "Mannion Plumbing and Heating has served the Ottawa region for over 60 years with plumbing and HVAC work. Licensed HVAC experts handle heating, cooling, ventilation, water heaters and air quality for homes and businesses.",
  "services": [
   "Furnace repair and replacement",
   "Air conditioning repair and replacement",
   "Boiler services",
   "Heat pumps",
   "Radiators",
   "Water heaters",
   "Plumbing",
   "Commercial HVAC"
  ],
  "areas": [
   "Ottawa",
   "Manotick",
   "Kemptville"
  ],
  "since": "over 60 years",
  "certs": null
 },
 "comfortrama": {
  "name": "Comfortrama Heating & Cooling",
  "short": "Comfortrama",
  "city": "Ottawa",
  "phone": "(613) 422-2939",
  "tel": "+16134222939",
  "accent": "#E8500A",
  "logo": "https://comfortrama.com/assets/images/LOGO__1_.webp",
  "tagline": "Your home's comfort starts here.",
  "about": "An Ottawa-based heating, cooling, gas and water heater team with over 15 years serving the region. Work is done by a TSSA-certified licensed gas technician with clear pricing before any job starts.",
  "services": [
   "Furnace installation and repair",
   "Heat pumps and boilers",
   "Central AC",
   "Ductless mini-splits",
   "Water heaters and tankless",
   "Gas lines and BBQ hookups",
   "Gas fireplaces",
   "HRV and air quality"
  ],
  "areas": [
   "Ottawa",
   "Orléans",
   "Kanata",
   "Nepean",
   "Barrhaven",
   "Stittsville",
   "Gloucester",
   "Manotick",
   "Blackburn Hamlet",
   "Greely"
  ],
  "since": "15+ years in Ottawa",
  "certs": [
   "TSSA-certified licensed gas technician",
   "Fully insured"
  ]
 },
 "advanced-hvac": {
  "name": "Advanced HVAC Inc.",
  "short": "Advanced HVAC",
  "city": "Ottawa",
  "phone": "(613) 833-9963",
  "tel": "+16138339963",
  "accent": "#D0021B",
  "logo": "https://advancedhvac.ca/wp-content/uploads/2025/03/logo-header.png",
  "tagline": "Ottawa HVAC, Heating & Cooling Experts. Furnace, AC, Heat Pump & Water Heater Service, 24/7",
  "about": "A family-operated Ottawa heating and cooling company owned by brothers Dave and Martin, serving homes and businesses since 2007 from their Gloucester office. They offer 24-hour service year-round and focus on long-term client relationships.",
  "services": [
   "Furnace installation and repair",
   "Air conditioning",
   "Heat pumps",
   "Boilers",
   "Radiant floor heating",
   "Gas fireplaces",
   "Water heaters and tankless",
   "Commercial HVAC"
  ],
  "areas": [
   "Ottawa",
   "Kanata",
   "Stittsville",
   "Nepean",
   "Gloucester",
   "Alta Vista",
   "Barrhaven",
   "Vanier",
   "Orleans",
   "Westboro"
  ],
  "since": "2007",
  "certs": [
   "TSSA-licensed technicians",
   "BBB A+ accredited",
   "Factory authorized Bryant dealer",
   "Carrier dealer",
   "Mitsubishi Electric, Rinnai, American Standard, Uponor, Bradford White installer"
  ]
 },
 "mackay-heating": {
  "name": "MacKay Heating & Cooling",
  "short": "MacKay",
  "city": "St. Catharines",
  "phone": "(905) 688-1849",
  "tel": "+19056881849",
  "accent": "#CC9C3C",
  "logo": "https://mackayheating.ca/wp-content/uploads/2024/10/MACKAY-HVAC-logo.png",
  "tagline": "Your Trusted Local HVAC Experts",
  "about": "A trusted HVAC service provider in the Niagara region since 1967, serving homes and businesses from its shop in St. Catharines.",
  "services": [
   "Furnaces",
   "Air conditioning",
   "Boilers",
   "Water heaters",
   "Mini splits",
   "Heat pumps",
   "Indoor air quality",
   "Commercial HVAC",
   "24/7 emergency service"
  ],
  "areas": [
   "Grimsby",
   "St. Catharines",
   "Niagara Falls",
   "Welland",
   "Fort Erie",
   "Niagara Region"
  ],
  "since": "1967",
  "certs": [
   "Certified gas fitters in Ontario",
   "Fully insured and bonded"
  ]
 },
 "orzech-heating": {
  "name": "Orzech Heating & Cooling",
  "short": "Orzech",
  "city": "London",
  "phone": "(519) 204-8080",
  "tel": "+15192048080",
  "accent": null,
  "logo": null,
  "tagline": "HVAC London Ontario. Quality Service Guaranteed.",
  "about": "A London, Ontario heating, cooling and plumbing company founded by Victor Orzech, based at 15 Towerline Place.",
  "services": [
   "Furnace install, repair and replacement",
   "Central and ductless AC",
   "Heat pumps",
   "Gas fireplaces",
   "Ductwork",
   "Pool heaters",
   "Plumbing repairs",
   "Commercial boiler and rooftop HVAC",
   "Maintenance plans",
   "Financing"
  ],
  "areas": [
   "London",
   "Surrounding communities"
  ],
  "since": null,
  "certs": null
 },
 "generations-heating": {
  "name": "Generations Heating and Air Conditioning Ltd",
  "short": "Generations Heating",
  "city": "Kitchener",
  "phone": "(519) 635-4561",
  "tel": "+15196354561",
  "accent": "#FC9C24",
  "logo": "https://www.generationsheating.com/wp-content/uploads/2022/08/Generations-Logo-1.png",
  "tagline": "Serving the Kitchener-Waterloo-Cambridge & Surrounding Areas for 20+ Years!",
  "about": "A family-owned heating and air conditioning company serving Kitchener, Waterloo, Cambridge and the surrounding area.",
  "services": [
   "Furnaces",
   "Air conditioners",
   "Heat pumps",
   "Water heaters",
   "Pool heaters",
   "Ductless heating and cooling",
   "Fireplaces",
   "Air quality",
   "Water softeners",
   "Gas fitting and piping"
  ],
  "areas": [
   "Kitchener",
   "Waterloo",
   "Cambridge",
   "Surrounding areas"
  ],
  "since": null,
  "certs": [
   "Brands: Bryant, Payne, John Wood, Navien, Continental, Kingsman"
  ]
 },
 "kingston-home-heating": {
  "name": "Kingston Home Heating",
  "short": "Kingston Home Heating",
  "city": "Kingston",
  "phone": "(613) 389-5544",
  "tel": "+16133895544",
  "accent": "#6C0C0C",
  "logo": "https://static.wixstatic.com/media/12e639_7b9f5ee3c0324eacbb99feb1ddf39d6e~mv2.png",
  "tagline": "Trusted HVAC services in Kingston",
  "about": "A Kingston heating and cooling company in business since 1990, now led by James Lilly, offering heating, cooling, water heaters, fireplaces and oil boilers.",
  "services": [
   "Heating",
   "Boilers and water heaters",
   "Air conditioning",
   "Oil heat",
   "Fireplaces",
   "HVAC installation",
   "Maintenance and repairs",
   "Viessmann oil boilers",
   "Memberships"
  ],
  "areas": [
   "Kingston"
  ],
  "since": "1990",
  "certs": [
   "Licensed and insured",
   "Certified, well-trained technicians"
  ]
 },
 "custom-gas": {
  "name": "Custom Gas Heating & Air Conditioning",
  "short": "Custom Gas",
  "city": "Orillia",
  "phone": "(705) 326-1649",
  "tel": "+17053261649",
  "accent": null,
  "logo": null,
  "tagline": "Servicing Orillia, Ontario & Area since 1986",
  "about": "An Orillia company installing and servicing natural gas and propane heating, hot water and air conditioning since 1986.",
  "services": [
   "Natural gas and propane installations",
   "Domestic hot water",
   "Boiler heating systems",
   "Forced-air furnaces",
   "Air conditioning",
   "Single-room units",
   "Zone heating and cooling",
   "Ductless systems"
  ],
  "areas": [
   "Orillia",
   "Surrounding area"
  ],
  "since": "1986",
  "certs": null
 },
 "home-comfort-hvac": {
  "name": "Home Comfort HVAC",
  "short": "Home Comfort HVAC",
  "city": "Kingston",
  "phone": "(613) 572-1511",
  "tel": "+16135721511",
  "accent": "#0C3C6C",
  "logo": "https://irp.cdn-website.com/14e2fc61/dms3rep/multi/opt/226162783_109287398114270_2984037272198636047_n-189w.jpg",
  "tagline": "Delivering Premier Comfort Solutions",
  "about": "A Kingston heating and cooling company with about two decades of experience, covering a 150 km radius between Napanee and Gananoque.",
  "services": [
   "Heating and cooling systems",
   "Water and fireplace systems",
   "Gas and piping infrastructure",
   "Air quality and ventilation"
  ],
  "areas": [
   "Kingston",
   "South Frontenac",
   "Napanee",
   "Gananoque",
   "Sharbot Lake"
  ],
  "since": null,
  "certs": [
   "TSSA",
   "HRAI",
   "Skilled Trades Ontario (names inferred from logo link URLs)"
  ]
 },
 "shiptons-heating": {
  "name": "Shipton's Heating & Cooling Ltd",
  "short": "Shipton's",
  "city": "Hamilton",
  "phone": "(905) 549-4616",
  "tel": "+19055494616",
  "accent": "#0CB4B4",
  "logo": "https://d2if3j13w19mqs.cloudfront.net/6aaafc5d23d85fb823c14463/shiptons.ca/images/134ebd6a202c201c2897e34012c740cf2cd13ddc11c5364d972c14d4a88ac979.webp",
  "tagline": "Your Family's Comfort is Our Business",
  "about": "A locally owned and operated family heating and cooling company serving Hamilton, Burlington, Brantford, Niagara and nearby towns.",
  "services": [
   "Air conditioning repair and installation",
   "Furnace repair and installation",
   "Boilers",
   "Heat pumps",
   "Gas fireplaces",
   "Water heaters and tankless",
   "Air quality and duct cleaning",
   "Water filtration",
   "VIP Membership maintenance plan"
  ],
  "areas": [
   "Hamilton",
   "Ancaster",
   "Dundas",
   "Stoney Creek",
   "Waterdown",
   "Burlington",
   "Oakville",
   "Brantford",
   "Caledonia",
   "Grimsby",
   "St. Catharines"
  ],
  "since": null,
  "certs": [
   "Readers' Choice 2022 Platinum Winner",
   "Top Choice Air Conditioning & Heating Company 2022 and 2024",
   "Fully licensed (no numbers shown)"
  ]
 },
 "northland-home-comfort": {
  "name": "Northland Home Comfort Ltd.",
  "short": "Northland",
  "city": "Warminster",
  "phone": "(705) 321-9456",
  "tel": "+17053219456",
  "accent": "#243C54",
  "logo": null,
  "tagline": "Furnace, heat pump or hydronics, priced before anything is ordered.",
  "about": "A Warminster-based heating and cooling company with 20+ years in the trade, serving Simcoe County and Muskoka with flat-rate, priced-up-front quotes.",
  "services": [
   "Hydronic heating",
   "In-floor heating",
   "Snow melt",
   "Furnaces and air handlers",
   "Central and ductless heat pumps",
   "Air conditioning",
   "Indoor air quality",
   "Custom ductwork",
   "Water heaters and tankless",
   "Emergency service"
  ],
  "areas": [
   "Barrie",
   "Orillia",
   "Coldwater",
   "Midland",
   "Penetanguishene",
   "Oro-Medonte",
   "Severn",
   "Ramara",
   "Washago",
   "Gravenhurst",
   "Bracebridge",
   "Muskoka Lakes"
  ],
  "since": null,
  "certs": [
   "TSSA registered (Reg. FS-R-50021)",
   "WSIB covered",
   "Licensed and insured"
  ]
 },
 "hamilton-heating-cooling": {
  "name": "Hamilton Heating and Cooling",
  "short": "Hamilton Heating & Cooling",
  "city": "Hamilton",
  "phone": "(905) 847-1641",
  "tel": "+19058471641",
  "accent": null,
  "logo": null,
  "tagline": "Heating & Cooling Experts Since 2000",
  "about": "A Hamilton heating and cooling company serving Hamilton, Stoney Creek, Ancaster, Dundas and Waterdown with furnace, AC, heat pump and water heater work.",
  "services": [
   "AC repair, installation and replacement",
   "Furnace repair, installation and maintenance",
   "24/7 emergency furnace repair",
   "Heat pumps",
   "Water heaters (tank and tankless)",
   "Air treatment, filtration and humidifiers"
  ],
  "areas": [
   "Hamilton",
   "Stoney Creek",
   "Ancaster",
   "Dundas",
   "Waterdown",
   "Glanbrook",
   "Mount Hope"
  ],
  "since": "2000",
  "certs": [
   "TSSA certified (gas work)",
   "Licensed and insured",
   "Certified refrigerant technicians"
  ]
 },
 "arcc-mechanical": {
  "name": "A.R.C.C. Mechanical",
  "short": "A.R.C.C.",
  "city": "Innisfil",
  "phone": "(705) 718-6616",
  "tel": "+17057186616",
  "accent": "#E49C54",
  "logo": "https://irp.cdn-website.com/4ad82f3b/dms3rep/multi/opt/transparent-logo-1920w.png",
  "tagline": "Dedicated to excellence in heating and cooling solutions",
  "about": "An Innisfil HVAC contractor serving Simcoe County since 2013 with furnace, air conditioning, heat pump, boiler and gas work.",
  "services": [
   "Furnace installation and repair",
   "Air conditioning installation and repair",
   "Tankless water heaters",
   "Heat pumps",
   "Boilers",
   "Water heaters",
   "Ductless AC",
   "Generators",
   "Gas piping",
   "Gas fireplaces",
   "Sheet metal",
   "HRV/ERV"
  ],
  "areas": [
   "Innisfil",
   "Angus",
   "Barrie",
   "Essa Township",
   "Orillia",
   "Oro-Medonte",
   "Shanty Bay",
   "Springwater",
   "Wasaga"
  ],
  "since": "2013",
  "certs": [
   "TSSA licensed contractor",
   "Member of the Ontario College of Trades",
   "Consumer Choice Awards recipient (no year given)"
  ]
 },
 "gillanders-heating": {
  "name": "Gillanders Heating Ltd.",
  "short": "Gillanders",
  "city": "Chatham",
  "phone": "(519) 354-3380",
  "tel": "+15193543380",
  "accent": "#E48424",
  "logo": "https://gillandersheating.ca/wp-content/uploads/2023/07/Logo-1080x720-px-01.png",
  "tagline": "We'll treat you like family!",
  "about": "A family-run Chatham heating and cooling company in business since 1947, serving Chatham-Kent and nearby towns.",
  "services": [
   "AC tune-up, repair and installation",
   "Ductless AC and heat pumps",
   "Furnace tune-up, repair and installation",
   "Fireplaces",
   "Indoor air quality",
   "Water heaters",
   "Financing and leasing"
  ],
  "areas": [
   "Chatham",
   "Blenheim",
   "Dresden",
   "Tilbury",
   "Ridgetown",
   "Merlin",
   "Thamesville",
   "Wallaceburg",
   "Sarnia",
   "Lambton"
  ],
  "since": "1947",
  "certs": null
 },
 "evertemp": {
  "name": "Evertemp Inc.",
  "short": "Evertemp",
  "city": "Inverary",
  "phone": "(613) 634-0178",
  "tel": "+16136340178",
  "accent": "#0C840C",
  "logo": "https://cdn.actionlocalwebsites.com/wp-content/uploads/sites/132/2022/11/21110939/605.jpeg",
  "tagline": "Quality service is our pride",
  "about": "A locally and family owned heating, ventilation, air conditioning and refrigeration company in Inverary, serving the Greater Kingston area for more than 23 years.",
  "services": [
   "Heating",
   "Ventilation",
   "Air conditioning",
   "Refrigeration"
  ],
  "areas": [
   "Greater Kingston area",
   "Inverary"
  ],
  "since": null,
  "certs": [
   "Factory authorized and trained technicians (per site)"
  ]
 },
 "syncair": {
  "name": "SyncAir Heating and Cooling Inc.",
  "short": "SyncAir",
  "city": "Peterborough",
  "phone": "(683) 307-0001",
  "tel": "+16833070001",
  "accent": "#FC3C0C",
  "logo": "https://www.syncair.ca/assets/logo.PNG",
  "tagline": "Reliable heating and cooling solutions for homes across Peterborough and surrounding communities.",
  "about": "A locally owned and operated heating and cooling company serving Peterborough, Kawartha Lakes and Durham.",
  "services": [
   "Furnace repair, installation and maintenance",
   "AC repair, installation and maintenance",
   "Heat pumps",
   "Hot water tanks and tankless water heaters",
   "Boilers"
  ],
  "areas": [
   "Peterborough",
   "Kawartha Lakes",
   "Durham"
  ],
  "since": null,
  "certs": [
   "Licensed and insured (no numbers shown)"
  ]
 },
 "ambient-air-systems": {
  "name": "Ambient Air Systems",
  "short": "Ambient Air",
  "city": "Sutton",
  "phone": "(905) 713-5398",
  "tel": "+19057135398",
  "accent": "#3C9CCC",
  "logo": "https://ambientairsystems.com/wp-content/uploads/2025/12/header-10_header-10_logo_image-1.webp",
  "tagline": "Honest, Professional and Affordable",
  "about": "A locally owned heating and cooling company at 157 High St in Sutton, serving Georgina, Keswick, Newmarket and Aurora since 2007.",
  "services": [
   "Heating and furnace installation, repair and maintenance",
   "Cooling and AC installation and repair",
   "Water treatment systems",
   "Gas piping",
   "Residential emergency repairs",
   "Commercial installation, repair and maintenance"
  ],
  "areas": [
   "Georgina",
   "Keswick",
   "Sutton",
   "Newmarket",
   "Aurora"
  ],
  "since": "2007",
  "certs": [
   "TSSA certified",
   "WSIB certified",
   "Fully insured"
  ]
 },
 "comfortek": {
  "name": "Comfortek Heating & Air Conditioning Inc.",
  "short": "Comfortek",
  "city": "Mississauga",
  "phone": "(416) 885-4376",
  "tel": "+14168854376",
  "accent": "#0C609C",
  "logo": "https://comfortek.baremetal.ca/images/comfortek_logo.gif",
  "tagline": "Pleasant, courteous and reliable customer service",
  "about": "A family-owned Mississauga heating and air conditioning company founded in 2001 by technician Chet Solanki, selling, installing and servicing home heating and cooling systems.",
  "services": [
   "Furnace sales and installation (Goodman, KeepRite)",
   "Air conditioner sales and installation (Goodman, KeepRite)",
   "Tankless water heaters (Navien, Noritz, Rinnai)",
   "Humidifiers",
   "UV air purification",
   "Air filters",
   "Furnace and AC maintenance",
   "Service on all brands",
   "Financing"
  ],
  "areas": [
   "Mississauga"
  ],
  "since": "2001",
  "certs": [
   "Gas Technician licence (owner, since 1992)",
   "Certificate of Qualification, Refrigeration and Air Conditioning (owner, since 1997)",
   "BBB profile linked on site"
  ]
 },
 "hvac-homestyle": {
  "name": "HVAC Homestyle Inc.",
  "short": "HVAC Homestyle",
  "city": "Brampton",
  "phone": "(647) 862-8459",
  "tel": "+16478628459",
  "accent": null,
  "logo": null,
  "tagline": "Working to serve comfort and bring satisfaction.",
  "about": "A Brampton heating, ventilation and air conditioning company run by certified HVAC technician Babak Hushidary, established in 2013, doing installs, replacements and repairs and selling gas fireplaces.",
  "services": [
   "Installations and replacements",
   "Diagnostics and service calls",
   "Sales calls and estimates",
   "Gas fireplaces (online store)"
  ],
  "areas": [
   "Brampton"
  ],
  "since": "2013",
  "certs": [
   "Certified HVAC technician (per owner bio, no licence numbers shown)"
  ]
 },
 "kyle-spurr-hvac": {
  "name": "Kyle Spurr HVAC",
  "short": "Kyle Spurr HVAC",
  "city": "Georgetown (Halton Hills)",
  "phone": "(289) 440-4281",
  "tel": "+12894404281",
  "accent": "#54B4E4",
  "logo": "https://www.kylespurrhvac.com/files/theme/400dpilogocropped.png",
  "tagline": "Professional, Affordable Heating & Air Conditioning Services",
  "about": "A family-operated Halton Hills HVAC company run by Kyle and Hillary, providing residential heating, cooling, gas, air quality, hot water and refrigeration service since 2019, 24/7.",
  "services": [
   "Furnaces",
   "Gas lines and gas appliance connection",
   "Air conditioners",
   "Indoor air quality",
   "Water heaters",
   "Fireplaces",
   "Refrigeration",
   "24/7 emergency service"
  ],
  "areas": [
   "Halton Hills",
   "Milton",
   "Guelph",
   "Erin",
   "Brampton",
   "Mississauga",
   "Orangeville",
   "Arthur",
   "Mount Forest"
  ],
  "since": "2019",
  "certs": [
   "Licensed Refrigeration and Air Conditioning Systems Mechanic (Ontario College of Trades)",
   "G2 licensed gas fitter",
   "TSSA certified"
  ]
 },
 "dons-heating": {
  "name": "Don's Heating and Cooling",
  "short": "Don's",
  "city": "Orangeville",
  "phone": "(519) 942-1568",
  "tel": "+15199421568",
  "accent": "#D0312D",
  "logo": "https://donsheatingandcooling.com/wp-content/uploads/2025/06/cropped-Dons-Heating-and-Cooling-logo.webp",
  "tagline": "Since 1990 making your house feel like home",
  "about": "An Orangeville HVAC contractor since 1990, with a second location in Alliston, installing and servicing heating, cooling, fireplaces and more across Dufferin and Simcoe counties.",
  "services": [
   "Furnaces",
   "Air conditioners",
   "Heat pumps",
   "Water heaters and boilers",
   "Indoor air quality",
   "Fireplaces",
   "Barbecues",
   "Gas lines",
   "Central vacuums",
   "Ductless systems",
   "Service maintenance agreements"
  ],
  "areas": [
   "Orangeville",
   "Alliston",
   "Erin",
   "Caledon",
   "Shelburne",
   "Adjala-Tosorontio",
   "Grand Valley",
   "Mulmur",
   "Amaranth",
   "Fergus"
  ],
  "since": "1990",
  "certs": [
   "Carrier Factory Authorized Dealer",
   "Carrier President's Award, fifth consecutive year in 2024 (per site)"
  ]
 },
 "premier-hvac-brantford": {
  "name": "Premier HVAC Inc.",
  "short": "Premier HVAC",
  "city": "Brantford",
  "phone": "(519) 755-8199",
  "tel": "+15197558199",
  "accent": "#FC6000",
  "logo": "https://www.premierhvac.ca/assets/images/newlogo2022b.png",
  "tagline": "Reliable Heating & Cooling Service",
  "about": "A Brantford-area heating and air conditioning company with over 15 years of experience, serving homes and businesses in Brantford, Paris and St. George.",
  "services": [
   "A/C installation and repair",
   "Ductless mini splits",
   "Duct work",
   "Gas fireplaces, inserts and stoves",
   "Furnace repair and replacement",
   "Humidifiers",
   "Pre-season maintenance",
   "UV germicidal lights",
   "HRV/ERV ventilation",
   "Water heaters (tank and tankless)",
   "Financing"
  ],
  "areas": [
   "Brantford",
   "Paris",
   "St. George",
   "Surrounding area"
  ],
  "since": null,
  "certs": [
   "Licensed air conditioning and gas technicians (no numbers shown)"
  ]
 },
 "emrick-mechanical": {
  "name": "Emrick Mechanical",
  "short": "Emrick",
  "city": "Brantford",
  "phone": "(519) 770-8234",
  "tel": "+15197708234",
  "accent": "#0090CC",
  "logo": "https://static.wixstatic.com/media/59f53f_c39e788b4f504d2cb8816cd52054fc92~mv2.png",
  "tagline": "Precision, Punctuality, Quality",
  "about": "A Brantford commercial and residential HVAC company co-founded by Chris Stewart and Chuck, handling heating, air conditioning, refrigeration, ventilation and gas piping.",
  "services": [
   "Furnace repair and installation",
   "Air conditioning repair and installation",
   "Fireplaces",
   "Duct work",
   "Hot water tanks and boilers",
   "Excalibur water softeners",
   "Gas lines",
   "Commercial rooftop units",
   "Refrigeration",
   "Leasing and financing (Comfort Owl)"
  ],
  "areas": [
   "Brantford",
   "Surrounding area"
  ],
  "since": null,
  "certs": [
   "Licensed 313A Refrigeration and Air Conditioning Systems Mechanic (co-founder Chris Stewart)"
  ]
 },
 "frost-gas": {
  "name": "Frost Gas Services",
  "short": "Frost Gas",
  "city": "Brantford",
  "phone": "(519) 771-7401",
  "tel": "+15197717401",
  "accent": "#003C78",
  "logo": "https://www.frostgasservices.com/wp-content/themes/frost/assets/images/logo.jpg",
  "tagline": "Keeping you warm and cool is what we do!",
  "about": "A Brantford heating and air conditioning company at 628 Mt Pleasant Rd that repairs and installs furnaces, air conditioners, gas lines, hot water tanks and water softeners, and also rents equipment.",
  "services": [
   "Furnace repair and new furnaces",
   "Residential air conditioning",
   "Gas lines",
   "Hot water tanks",
   "Water softeners",
   "Furnace, A/C and water heater rentals",
   "Commercial restaurant equipment repair"
  ],
  "areas": [
   "Brantford"
  ],
  "since": null,
  "certs": null
 },
 "bailey-heating": {
  "name": "Bailey Heating and Cooling Ltd.",
  "short": "Bailey",
  "city": "Milton",
  "phone": "(905) 878-4821",
  "tel": "+19058784821",
  "accent": "#FC6000",
  "logo": "https://baileyheatingcooling.com/__static/production-networksolutions-9/559/2001559/9gH7TEjP/a7412c10fec142baacb616294b107046",
  "tagline": "Serving Milton and Area for Over 65 Years",
  "about": "Milton's oldest heating and cooling company, family-owned and operated since 1960, installing, servicing and repairing furnaces, air conditioners and fireplaces.",
  "services": [
   "Furnace service, repair and replacement",
   "Air conditioner service and installation",
   "Fireplace installation and service",
   "Service contracts",
   "Commercial HVAC"
  ],
  "areas": [
   "Milton",
   "Georgetown",
   "Puslinch",
   "Campbellville",
   "Hornby",
   "Oakville",
   "Freelton",
   "Burlington",
   "Acton",
   "Moffat",
   "Halton Hills"
  ],
  "since": "1960",
  "certs": [
   "WSIB",
   "HRAI",
   "TSSA",
   "Safe Contractor certified",
   "Milton Chamber of Commerce member"
  ]
 },
 "halls-heat-cool": {
  "name": "Hall's Heat & Cool Inc.",
  "short": "Hall's",
  "city": "Guelph",
  "phone": "(519) 836-8900",
  "tel": "+15198368900",
  "accent": "#0078C0",
  "logo": "http://www.hallsheatcool.com/web/image/website/1/logo",
  "tagline": "Guelph's Oldest Home Comfort Supplier since 1975!",
  "about": "A family-owned Guelph heating and cooling company since 1975 and an authorized Carrier dealer, serving Guelph, Elora, Fergus and the surrounding area from 245 Speedvale Ave West.",
  "services": [
   "Furnaces",
   "Air conditioners and heat pumps",
   "Humidifiers",
   "Air quality systems",
   "Fireplaces (Continental, Heat N Glo)",
   "HRV / air exchangers",
   "In-floor warming",
   "Rental water heaters",
   "24/7 emergency service"
  ],
  "areas": [
   "Guelph",
   "Elora",
   "Fergus",
   "Surrounding area"
  ],
  "since": "1975",
  "certs": [
   "Authorized Carrier dealer",
   "Fully licensed technicians (no numbers shown)"
  ]
 },
 "pinewood-heating": {
  "name": "Pinewood Heating & Air Conditioning Ltd.",
  "short": "Pinewood",
  "city": "Cambridge",
  "phone": "(519) 622-8000",
  "tel": "+15196228000",
  "accent": "#FCCC00",
  "logo": "https://static.wixstatic.com/media/ba2cd3_3fdedb0f081d4a35af0c06b10c29c02c~mv2.png",
  "tagline": "Your Home Comfort Specialists",
  "about": "A family owned and operated Cambridge heating and air conditioning company serving customers since 1982, with a second location in Markham and 24/7 emergency service.",
  "services": [
   "Heating",
   "Hydronic heating",
   "Fireplaces",
   "Cooling",
   "Air quality, ventilation and air cleaning",
   "Seasonal maintenance",
   "24/7 emergency service"
  ],
  "areas": [
   "Cambridge",
   "Kitchener",
   "Markham",
   "Greater Toronto Area"
  ],
  "since": "1982",
  "certs": null
 },
 "gm-heating": {
  "name": "GM Heating & Cooling Inc.",
  "short": "GM Heating",
  "city": "Brampton",
  "phone": "(647) 749-8899",
  "tel": "+16477498899",
  "accent": "#D86024",
  "logo": "https://gmheating.ca/wp-content/uploads/2026/09/cropped-cropped-GM-Heating-Cooling-Final-Logo-Original-scaled-3-e1790207660193-1.png",
  "tagline": "Comfort You Can Feel. Service You Can Trust.",
  "about": "A family HVAC business at 8 Melanie Dr in Brampton with over a decade of heating, cooling and air quality work across the GTA.",
  "services": [
   "Air conditioners",
   "Furnaces",
   "Water heaters",
   "Heat pumps",
   "Boilers and radiant",
   "Protection and maintenance plans",
   "Emergency service"
  ],
  "areas": [
   "Brampton",
   "Mississauga",
   "Etobicoke",
   "Vaughan",
   "North York",
   "Oakville",
   "Burlington"
  ],
  "since": null,
  "certs": [
   "Licensed and insured (no numbers shown)",
   "10-year parts and labour warranty on installs (per site)"
  ]
 },
 "airtemp-hvac": {
  "name": "AirTemp HVAC Heating & Air Conditioning",
  "short": "AirTemp",
  "city": "Burlington",
  "phone": "(905) 630-5949",
  "tel": "+19056305949",
  "accent": "#3C90CC",
  "logo": "https://airtemp-hvac.ca/wp-content/uploads/2024/06/AirTemp-HVAC-Logo-1.png",
  "tagline": "Trustworthy and efficient HVAC service",
  "about": "A Burlington heating and air conditioning company at 3432 Mikalda Rd offering furnace, AC, heat pump, gas line and fireplace service with same-day repairs.",
  "services": [
   "Air conditioning installation and repair",
   "Furnace repair",
   "Gas fireplace service",
   "Gas line service",
   "Heat pump service",
   "Preventive maintenance",
   "Annual HVAC inspections",
   "Financing"
  ],
  "areas": [
   "Burlington",
   "Hamilton",
   "Oakville",
   "Milton",
   "Mississauga",
   "St. Catharines",
   "Waterdown",
   "Toronto"
  ],
  "since": null,
  "certs": [
   "TSSA-certified technicians (per site)"
  ]
 },
 "air-heating-plus": {
  "name": "Air Heating Plus, Ltd.",
  "short": "Air Heating Plus",
  "city": "Mississauga",
  "phone": "(416) 889-6344",
  "tel": "+14168896344",
  "accent": null,
  "logo": null,
  "tagline": "Top quality solutions for a comfortable and healthy home environment",
  "about": "A family owned and operated heating and air conditioning company serving the Greater Toronto area since 2007, with TSSA-certified technicians.",
  "services": [
   "Gas and electric heating",
   "Air conditioning",
   "Air quality (filtration and UV)",
   "Water heater installation",
   "Gas fireplace installation and service",
   "Gas pool heaters",
   "Furnace and AC tune-ups",
   "24-hour service"
  ],
  "areas": [
   "Greater Toronto Area"
  ],
  "since": "2007",
  "certs": [
   "TSSA-certified technicians (per site)",
   "Sheet metal fabrication"
  ]
 },
 "arthurs-fuel": {
  "name": "Arthurs Fuel",
  "short": "Arthurs",
  "city": "East Garafraxa (Orangeville area)",
  "phone": "(866) 644-9326",
  "tel": "+18666449326",
  "accent": "#006CA8",
  "logo": "https://arthursfuel.com/wp-content/uploads/2020/12/arthursfuellogo2020.jpg",
  "tagline": "A Trusted Name In The Industry Since 1963!",
  "about": "A locally owned family business run by the Arthurs family since 1963, delivering propane and fuel and installing furnaces, air conditioning and boilers around Orangeville.",
  "services": [
   "High-efficiency oil, propane and natural gas furnaces",
   "Air conditioning",
   "In-floor heating",
   "Boilers",
   "Garage and shop heaters",
   "Humidifiers and HRVs",
   "24-hour emergency repair",
   "Fuel and propane delivery"
  ],
  "areas": [
   "Orangeville",
   "Grand Valley",
   "Shelburne",
   "Surrounding areas"
  ],
  "since": "1963",
  "certs": [
   "TSSA Quality Assessed Contractor",
   "WSIB certified"
  ]
 },
 "aq-heating": {
  "name": "AQ Heating and Cooling",
  "short": "AQ Heating",
  "city": "Brampton",
  "phone": "(647) 272-5165",
  "tel": "+16472725165",
  "accent": "#3078D8",
  "logo": "https://aqhvac.ca/wp-content/uploads/2025/08/Group-2147226932.png",
  "tagline": "Trusted HVAC Services in the Greater Toronto Area",
  "about": "A locally owned and operated HVAC company with 15+ years of experience, serving homes and businesses in Brampton, Mississauga, Georgetown and Caledon.",
  "services": [
   "Gas furnace repair, maintenance and installation",
   "Air conditioning service and installation",
   "Water heaters",
   "Air handlers",
   "UV lights",
   "Commercial rooftop units",
   "Unit heaters",
   "24/7 emergency repair"
  ],
  "areas": [
   "Brampton",
   "Mississauga",
   "Georgetown",
   "Caledon"
  ],
  "since": null,
  "certs": [
   "TSSA-certified (per site)"
  ]
 }
};

(function () {
  var slug = new URLSearchParams(location.search).get("c");
  var co = slug && Object.prototype.hasOwnProperty.call(COMPANIES, slug) ? COMPANIES[slug] : null;

  function hexToRgb(h) {
    var m = /^#?([0-9a-f]{6})$/i.exec(h || ""); if (!m) return null;
    var n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function lum(rgb) {
    var a = rgb.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  }
  function mix(rgb, t) { return rgb.map(function (v) { return Math.round(v + (255 - v) * t); }); }
  function css(rgb, a) { return "rgb(" + rgb.join(" ") + (a != null ? " / " + a : "") + ")"; }
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function setAll(sel, fn) { document.querySelectorAll(sel).forEach(fn); }

  var ISSUE = [
    [/ac|air cond|cool|heat pump|ductless|mini/i, "Heat pump or AC"],
    [/thermostat/i, "Thermostat"],
    [/tune|mainten|clean|inspect/i, "Tune-up"],
    [/filter|air quality|duct|humid|purif/i, "Filter and airflow"]
  ];
  var BLURB = [
    [/\boil\b/i, "Oil furnaces and tanks serviced and replaced."],
    [/^heating$|hvac install|installation/i, "New systems sized right and installed clean."],
    [/repair/i, "Fast diagnosis and repairs on all makes and models."],
    [/emergenc|24/i, "Heat out at night? Call any time and a tech comes out."],
    [/furnace.*(repair|install)|furnaces?$/i, "Repairs, replacements and high-efficiency installs."],
    [/clean|tune|mainten|plan/i, "Yearly checks that keep it safe, efficient and running."],
    [/heat pump|ductless|mini/i, "Heat and cool with one efficient system."],
    [/air cond|\bac\b|cool/i, "Central AC installed, repaired and ready for summer."],
    [/water heater|tankless|hot water/i, "Tank and tankless water heaters, installed and fixed."],
    [/boiler|radiant/i, "Boilers and radiant heat, serviced and installed."],
    [/fireplace/i, "Gas fireplaces installed and serviced."],
    [/thermostat/i, "Smart thermostats set up and dialled in."],
    [/duct|air quality|humid|purif|ventil/i, "Cleaner air and better airflow in every room."],
    [/gas/i, "Licensed gas lines for appliances and BBQs."],
    [/plumb/i, "Plumbing repairs and installs from the same team."],
    [/commercial/i, "Rooftop units and HVAC for shops and offices."]
  ];
  function blurbFor(name) { for (var i = 0; i < BLURB.length; i++) if (BLURB[i][0].test(name)) return BLURB[i][1]; return "Done right, with a price before any work starts."; }
  var ICON = {
    flame: '<path d="M12 3c1 3 4 4.5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/>',
    snow: '<path d="M12 2v20M4.9 6l14.2 12M19.1 6 4.9 18M9 4l3 2 3-2M9 20l3-2 3 2"/>',
    wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    gauge: '<circle cx="12" cy="13" r="8"/><path d="M12 13l4-4M8 17h8"/>',
    wrench: '<path d="M14.5 5.5a4 4 0 0 0 5 5L12 18a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 0-2-2z"/><path d="M6 21l3-3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    building: '<path d="M4 21V5l8-2v18M12 9h8v12M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2"/>',
    check: '<path d="M4 12l5 5L20 6"/>'
  };
  function iconFor(n) {
    if (/emergenc|24/i.test(n)) return "clock";
    if (/heat pump|ductless|mini/i.test(n)) return "wind";
    if (/air cond|\bac\b|cool/i.test(n)) return "snow";
    if (/water|tankless|plumb|boiler|radiant/i.test(n)) return "drop";
    if (/thermostat/i.test(n)) return "gauge";
    if (/clean|tune|mainten|plan|inspect/i.test(n)) return "wrench";
    if (/commercial/i.test(n)) return "building";
    if (/duct|air quality|humid|purif|ventil/i.test(n)) return "wind";
    if (/furnace|fireplace|gas|heat/i.test(n)) return "flame";
    return "check";
  }
  function svg(k) { return '<svg class="svc__icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ICON[k] + "</svg>"; }
  window.__svcIcon = function (n) { return svg(iconFor(n)); };

  function issueFor(name) { for (var i = 0; i < ISSUE.length; i++) if (ISSUE[i][0].test(name)) return ISSUE[i][1]; return "Furnace repair"; }

  function apply() {
    var root = document.documentElement.style;
    var rgb = hexToRgb(co.accent);
    if (rgb) {
      var L = lum(rgb);
      // keep the accent readable on the dark page: lift very dark brand colours
      var acc = L < 0.12 ? mix(rgb, 0.35) : rgb;
      root.setProperty("--color-accent", css(acc));
      root.setProperty("--color-accent-2", css(mix(acc, 0.25)));
      root.setProperty("--color-accent-ink", lum(acc) > 0.35 ? "rgb(20 20 24)" : "rgb(250 250 250)");
      root.setProperty("--color-glow", css(acc, 0.5));
    }

    setAll('[data-brand="short"]', function (el) { el.textContent = co.short; });
    setAll('[data-brand="phone"]', function (el) { el.textContent = co.phone; });
    setAll("[data-tel]", function (el) { el.setAttribute("href", "tel:" + co.tel); });
    function first(t, max) { if (!t) return null; var f = (t.match(/^[^.!?]+[.!?]?/) || [t])[0].trim(); return f.length <= max ? f : null; }
    var tag = first(co.tagline, 60); if (tag) setAll('[data-brand="tagline"]', function (el) { el.textContent = tag; });
    setAll('[data-brand="headline"]', function (el) { el.textContent = co.headline || ("Heating and cooling in " + (co.city || "Ottawa") + "."); });
    setAll('[data-brand="about"]', function (el) { var ab = first(co.about, 170); if (ab) el.textContent = ab; else el.innerHTML = esc(co.short) + " repairs, installs and tunes furnaces, AC and heat pumps."; });
    setAll('[data-brand="note"]', function (el) {
      el.textContent = "A preview made for " + co.name + " by Comfort Call. Footage and photographs are AI-generated; your own photos, details and reviews go in before launch.";
    });

    if (co.logo) setAll("[data-logo]", function (img) {
      img.onload = function () { img.hidden = false; };
      img.onerror = function () { img.remove(); };
      img.alt = co.short + " logo"; img.src = co.logo;
    });

    if (co.services && co.services.length) setAll("[data-services]", function (ul) {
      ul.innerHTML = co.services.slice(0, 8).map(function (s, i) {
        var name = typeof s === "string" ? s : s.name, blurb = typeof s === "string" ? "" : (s.blurb || "");
        return '<li class="svc' + (i === 0 ? " svc--lead" : "") + '">' + svg(iconFor(name)) + '<h3>' + esc(name) + "</h3><p>" + esc(blurb || blurbFor(name)) +
          '</p><a href="#book" data-issue="' + issueFor(name) + '">Get a quote</a></li>';
      }).join("");
    });

    if (co.areas && co.areas.length) setAll("[data-areas]", function (p) {
      p.innerHTML = co.areas.slice(0, 10).map(function (a, i) { return i % 2 ? "<span>" + esc(a) + "</span>" : esc(a); }).join(" ");
    });

    if (co.areas && co.areas.length) document.querySelectorAll(".review__who").forEach(function (el, i) { el.textContent = "Homeowner, " + co.areas[i % co.areas.length]; });

    var facts = [];
    if (co.since) facts.push([/^\d{4}$/.test(co.since) ? "Since " + co.since : co.since.charAt(0).toUpperCase() + co.since.slice(1), "Serving " + (co.city || "the area")]);
    (co.certs || []).slice(0, 2).forEach(function (c) { facts.push([c, "Certified"]); });
    facts.push(["Free quotes", "Price before any work"]);
    if (facts.length < 3) facts.unshift(["Furnaces and AC", "Repair, install, maintain"]);
    setAll("[data-trust]", function (row) {
      row.innerHTML = facts.slice(0, 4).map(function (f) { return '<p class="trust__item"><strong>' + esc(f[0]) + "</strong><span>" + esc(f[1]) + "</span></p>"; }).join("");
    });

    document.title = co.short + ": heating and cooling" + (co.city ? " in " + co.city : "");
  }
  if (!co) return;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
})();
