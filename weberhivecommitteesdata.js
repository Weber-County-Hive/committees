/* ============================================================
   Weber County Hive — Committees Board data
   ------------------------------------------------------------
   FIELDS
     id        unique slug, lowercase, no spaces
     name      full committee / body name
     short     badge text (keep to ~6 chars)
     chambers  structural line (mono, small)
     controls  what it has power over
     summary   the finding, in one or two sentences
     date      ISO "YYYY-MM-DD" — publication or last major update.
               Leave as "" if unknown; undated entries sort last
               and show no date chip.
     tags      array of lowercase strings, used by search + filter chips.
               Keep tags reusable across pages so the filter row stays short.
     tally     optional { help, mixed, harm, dead }
     page      filename of the case-file page
     status    "live" or anything else (renders "Coming soon")
   ============================================================ */

const COMMITTEES = [
  {
    id: "mida-project-areas",
    name: "MIDA — The Eight Project Areas",
    short: "MIDA",
    chambers: "8 project areas · 5 counties · $121.6M proposed",
    controls: "Where MIDA's money goes, and what each project area was allowed to become",
    summary: "An authority created to save an air force base now sends 46.8% of its proposed budget to a ski corridor and 0.13% to the two areas on an active installation. The same fifteen questions asked of all eight project areas, from MIDA's own budget, ordinances and agreements.",
    date: "2026-09-04",
    tags: ["mida", "tax increment", "data centers", "box elder", "land use", "water", "disclosure"],
    page: "weberhivecommitteemidaprojectareas.html",
    status: "live"
  },
  {
    id: "nrae",
    name: "Natural Resources, Agriculture & Environment",
    short: "NRAE",
    chambers: "House standing · Senate standing · Joint interim",
    controls: "Water rights, mining & minerals, energy siting, wildlife policy",
    summary: "One joint interim body plus House and Senate standing committees — the committee system that shapes every 2026 water, energy, and mining bill before the public sees a floor vote.",
    date: "",
    tags: ["legislature", "water", "energy", "mining", "wildlife"],
    tally: { help: 2, mixed: 2, harm: 4, dead: 3 },
    page: "weber-hive-committee-nrae.html",
    status: "live"
  },
  {
    id: "judiciary",
    name: "Judiciary",
    short: "JUD",
    chambers: "House standing · Senate standing · Joint interim",
    controls: "Court structure, judicial appointments, judicial transparency",
    summary: "The committee system that produced 2026's biggest restructuring of Utah's courts — Chief Justice selection, a new case-reassignment tool, and a real transparency win, all moving through the same two chairs.",
    date: "",
    tags: ["legislature", "courts", "transparency"],
    tally: { help: 1, mixed: 1, harm: 3, dead: 2 },
    page: "weber-hive-committee-judiciary.html",
    status: "live"
  },
  {
    id: "judicial-confirmation",
    name: "Senate Judicial Confirmation Committee",
    short: "SJC",
    chambers: "Senate · 7 members · confirms every judge the governor appoints",
    controls: "Hearings and recommendations on every Utah judicial appointment",
    summary: "Three of its seven senators also sit on the Judiciary committees that heard 2026's court bills. Now they question the nominees for the seats those bills created. Every hearing, every vote, and the claims made in the room checked against the record.",
    date: "2026-11-13",
    tags: ["legislature", "courts", "judges", "child welfare", "transparency"],
    page: "weber-hive-committee-judicial-confirmation.html",
    status: "live"
  },
  {
    id: "public-utilities-energy-transportation",
    name: "Public Utilities, Energy & Transportation",
    short: "PUTR",
    chambers: "Two House standing · One Senate standing · Two joint interim",
    controls: "Electricity, natural gas and nuclear power; roads, transit, vehicles and driver licenses",
    summary: "One of 33 seats belongs to a district that includes Weber County. H.B. 139 would have Rocky Mountain Power cover 20% when power costs run over the plan. Customers cover all of it today, and the company asked for $190.6 million for 2025.",
    date: "2026-12-27",
    tags: ["legislature", "energy", "utilities", "transportation", "nuclear"],
    page: "weber-hive-committee-public-utilities-energy-transportation.html",
    status: "live"
  },
  {
    id: "political-subdivisions-government-operations",
    name: "Political Subdivisions & Government Operations",
    short: "PSGO",
    chambers: "Two House standing · One Senate standing · Two joint interim",
    controls: "Cities, counties, special districts and PIDs; elections; public records and open meetings",
    summary: "17 of 36 members weren't on last year's lists. Eleven filed bills already have an interim committee's yes. S.B. 31 would add steps before you could sue over an open meeting. A draft to change how Weber County is run got 8 yes votes and 5 no, and the motion failed.",
    date: "2026-12-25",
    tags: ["legislature", "counties", "elections", "public records", "transparency"],
    page: "weber-hive-committee-political-subdivisions-government-operations.html",
    status: "live"
  },
  {
    id: "revenue-taxation",
    name: "Revenue & Taxation",
    short: "TAX",
    chambers: "House standing · Senate standing · Joint interim",
    controls: "Income, sales, property and phone taxes; tax credits; tax notices",
    summary: "New chairs for 2027, and 12 of 20 members who weren't on last year's lists. Six tax bills are already recommended. One, S.B. 22, would end three reports on big changes in property values; the last one listed 35 Weber County properties, third most in Utah.",
    date: "2026-12-25",
    tags: ["legislature", "taxes", "property tax", "transparency"],
    page: "weber-hive-committee-revenue-taxation.html",
    status: "live"
  },
  {
    id: "economic-development",
    name: "Economic Development & Workforce Services",
    short: "EDWS",
    chambers: "House standing · Senate standing · Joint interim",
    controls: "Reviews the Inland Port, MIDA and the Point; business incentives and workforce programs",
    summary: "On Oct. 21, 2026, lawmakers reviewed the Inland Port, MIDA and the Point. The Inland Port's handout listed $5.9 billion and 5,800 jobs, labeled \"projected\" with some contracts possibly unsigned. Who votes on each board, the 2026 data center incentive law, and what we're still checking.",
    date: "2026-12-18",
    tags: ["legislature", "inland port", "mida", "data centers", "appointed officials"],
    page: "weber-hive-committee-economic-development.html",
    status: "live"
  },
  {
    id: "cib-confirmation",
    name: "Senate Economic Development & Workforce Services Confirmation Committee",
    short: "CIB",
    chambers: "Senate · 7 members · vets the governor's picks for the Community Impact Board",
    controls: "Who sits on the board that hands out Utah's mineral lease money",
    summary: "The governor picks the members of the board that lends and grants Utah's mineral lease money to rural towns and counties; these seven senators vet each pick first. On Nov. 16, 2026 they recommended Sam Steed 6–0–1. Every hearing, every vote, and who sits where.",
    date: "2026-11-17",
    tags: ["legislature", "mineral lease", "appointed officials", "rural utah", "transparency"],
    page: "weber-hive-committee-cib-confirmation.html",
    status: "live"
  },
  {
    id: "alpr-oversight",
    name: "ALPR Oversight",
    short: "ALPR",
    chambers: "Three committees · two chambers · three sessions",
    controls: "License-plate-reader surveillance, data retention, law-enforcement oversight",
    summary: "Three committees with ALPR jurisdiction since 2025, four reform bills in three sessions, zero became law — two of them killed the identical way, on the same day. 2026's newest privacy body follows the same shape.",
    date: "",
    tags: ["legislature", "surveillance", "privacy", "policing"],
    page: "weber-hive-committee-alpr-oversight.html",
    status: "live"
  },
  {
    id: "mida-board",
    name: "Military Installation Development Authority — Board",
    short: "MIDA",
    chambers: "Governor (5 seats) · Senate President (1) · House Speaker (1) · Nonvoting (1)",
    controls: "Zoning, bonding, and tax increment across MIDA project areas statewide",
    summary: "Seven voting seats, three tied to project geography with an automatic-vacancy rule — and one seat, the chairmanship, with no equivalent rule at all as its holder heads into a lost election.",
    date: "",
    tags: ["mida", "appointed officials", "tax increment", "land use"],
    page: "weber-hive-committee-mida-board.html",
    status: "live"
  },
  {
    id: "mida-disclosures",
    name: "COI of MIDA",
    short: "MIDA",
    chambers: "8 voting/nonvoting seats · 5 Public Infrastructure Districts · 2 Development Review Committees",
    controls: "Conflict-of-interest disclosure across MIDA's main board and its subsidiary bodies",
    summary: "Nine people, nine forms, five different disclosure regimes — one member's role is paid, another's identical role is unpaid, and the districts that make most of the granular decisions mostly file nothing at all.",
    date: "2026-08-26",
    tags: ["mida", "disclosure", "appointed officials", "conflicts of interest"],
    page: "weber-hive-committee-mida-disclosures.html",
    status: "live"
  },
  {
    id: "federalism",
    name: "Federalism Commission",
    short: "FED",
    chambers: "Senate interim · House interim · Joint body",
    controls: "Federal-state relations research, recommended legislation, national coordination infrastructure",
    summary: "A body established in 2013 was rebuilt across three 2025 bills into something with real machinery: a university-housed institute tasked by statute with building a 50-state network, a PR contract that helped fund an actual lawsuit, and a pipeline that routes every federal guidance letter received by any state agency to its chairs.",
    date: "",
    tags: ["legislature", "federalism", "public lands"],
    page: "weber-hive-committee-federalism.html",
    status: "live"
  },
  {
    id: "wfrc-wfedd",
    name: "Wasatch Front Regional Council / Economic Development District",
    short: "WFRC",
    chambers: "27-member Council · 25-seat WFEDD Strategy Committee",
    controls: "Regional transportation planning, federal economic strategy (CEDS), CDBG and TLC grant funding across six counties",
    summary: "A regional planning board of mostly sitting mayors and commissioners, and a second committee beside it with a formal seat for Zions Bank and an active real-estate broker who seconds its motions — the body that decides which local projects get written into the region's federal economic strategy.",
    date: "",
    tags: ["regional planning", "transportation", "grants", "appointed officials"],
    page: "weber-hive-committee-wfrc-wfedd.html",
    status: "live"
  },
  {
    id: "board-wave",
    name: "15 Boards You Never Voted On",
    short: "BOARDS",
    chambers: "The Board Wave · 2023–2026 sessions",
    controls: "Water, energy, public money, housing loans, your data and more",
    summary: "Lawmakers created 15 boards since 2023 that deal with water, energy, public money and your data. See who fills the seats, what each can do, and which ones you can watch. Rebuilt and corrected in December 2026.",
    date: "2026-08-30",
    tags: ["appointed officials", "transparency"],
    page: "weber-hive-committee-board-rubric.html",
    status: "live"
  }
];

/* ------------------------------------------------------------
   TEMPLATE — copy inside the array above to add a new case file.
   Delete the leading slashes and fill it in.

  {
    id: "economic-development",
    name: "Economic Development & Workforce Services",
    short: "EDWS",
    chambers: "House standing · Senate standing",
    controls: "GOED/GOEO, business incentives, workforce programs",
    summary: "…",
    date: "",                                   // "YYYY-MM-DD" or "" if unknown
    tags: ["legislature"],                      // lowercase, reuse existing tags where possible
    tally: { help: 0, mixed: 0, harm: 0, dead: 0 },
    page: "weber-hive-committee-economic-development.html",
    status: "planned"                           // "live" makes the card clickable
  },

   ------------------------------------------------------------ */
