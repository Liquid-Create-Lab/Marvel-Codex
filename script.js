var codexEntries = new Array(
  {
    id: "SW-001",
    cat: "SECRET_WARS",
    universe: "Battleworld",
    name: "God Emperor Doom",
    alias: "Sovereign of Battleworld",
    power: 100,
    stats: { int: 7, str: 7, spd: 7, dur: 7, nrg: 7, fgt: 6 },
    accent: "linear-gradient(135deg, #d4d4d8 0%, #064e3b 100%)",
    affiliation: "Doomstadt / Molecule Man Conduit",
    status: "SUPREME RULER // SECRET WARS",
    summary: "Channeling the stolen omnipotent power of the Beyonders through Owen Reece, Doom salvaged fragments of dying universes into Battleworld.",
    dossier: "Rules the 41 patchwork domains of Battleworld from Castle Doom, enforcing law through the Thor Corps and Sheriff Strange.",
    abilities: "Omnipotent Beyonder Power, Reality Creation, Soul Manipulation, Supreme Sorcery"
  },
  {
    id: "MV-001",
    cat: "VILLAINS",
    universe: "Earth-828",
    name: "Doctor Doom",
    alias: "Victor Von Doom",
    power: 99,
    stats: { int: 7, str: 4, spd: 4, dur: 6, nrg: 6, fgt: 5 },
    accent: "linear-gradient(135deg, #064e3b 0%, #111827 100%)",
    affiliation: "Latveria / Multiversal Cabal",
    status: "ACTIVE // DOOMSDAY CATALYST",
    summary: "Master of arcane sorcery and hyper-advanced titanium armor whose multiversal ambitions trigger the convergence of all realities.",
    dossier: "Cross-dimensional telemetry flags Victor Von Doom as the primary architect behind Avengers: Doomsday.",
    abilities: "Mystic Energy Projection, Technopathic Armor, Temporal Manipulation, Hyper-Genius Intellect"
  },
  {
    id: "SW-002",
    cat: "SECRET_WARS",
    universe: "Earth-616",
    name: "Molecule Man",
    alias: "Owen Reece",
    power: 100,
    stats: { int: 4, str: 2, spd: 3, dur: 7, nrg: 7, fgt: 2 },
    accent: "linear-gradient(135deg, #1d4ed8 0%, #581c87 100%)",
    affiliation: "Multiversal Singularity",
    status: "LIVING MULTIVERSE BATTERY",
    summary: "Created by the Beyonders as a multiversal bomb across every reality; serves as the living conduit sustaining Battleworld.",
    dossier: "Every variant of Owen Reece across the multiverse shares one singular consciousness.",
    abilities: "Subatomic Matter & Energy Control, Multiversal Reality Anchoring"
  },
  {
    id: "SW-003",
    cat: "SECRET_WARS",
    universe: "TVA / Void",
    name: "The Beyonders",
    alias: "Ivory Kings",
    power: 100,
    stats: { int: 6, str: 7, spd: 7, dur: 7, nrg: 7, fgt: 4 },
    accent: "linear-gradient(135deg, #f59e0b 0%, #18181b 100%)",
    affiliation: "Outside the Multiverse",
    status: "EXTRADIMENSIONAL ARCHITECTS",
    summary: "Linear, omnipotent beings from outside space-time who engineered the Incursions to destroy the multiverse simultaneously.",
    dossier: "Capable of slaying Living Tribunal-level abstract entities across all realities at once.",
    abilities: "Extradimensional Omnipotence, Abstract Entity Destruction"
  },
  {
    id: "MV-004",
    cat: "HEROES",
    universe: "TVA / Void",
    name: "Loki Laufeyson",
    alias: "God of Stories",
    power: 100,
    stats: { int: 6, str: 5, spd: 6, dur: 6, nrg: 7, fgt: 5 },
    accent: "linear-gradient(135deg, #14532d 0%, #713f12 100%)",
    affiliation: "Time Variance Authority (End of Time)",
    status: "ACTIVE // TEMPORAL ANCHOR",
    summary: "Ascended to the Citadel at the End of Time, physically grasping and sustaining the infinite branches of the Multiverse Tree.",
    dossier: "Mastered centuries of time-slipping to replace the Temporal Loom with a living multiverse.",
    abilities: "Multiversal Timeline Sustenance, Time-Slipping, Frost Giant Physiology"
  },
  {
    id: "MV-003",
    cat: "HEROES",
    universe: "Earth-616",
    name: "Scarlet Witch",
    alias: "Wanda Maximoff",
    power: 98,
    stats: { int: 4, str: 3, spd: 4, dur: 5, nrg: 7, fgt: 4 },
    accent: "linear-gradient(135deg, #991b1b 0%, #18181b 100%)",
    affiliation: "Nexus Being",
    status: "PRESUMED DECEASED (WUNDAGORE)",
    summary: "A Nexus Being capable of spontaneous reality rewriting through Chaos Magic and the Darkhold prophecy.",
    dossier: "Collapsed Mount Wundagore across all realities to destroy every copy of the Darkhold.",
    abilities: "Chaos Magic Reality Warping, Psionic Manipulation, Telekinesis"
  },
  {
    id: "MV-013",
    cat: "VILLAINS",
    universe: "Earth-828",
    name: "Galactus",
    alias: "Devourer of Worlds",
    power: 99,
    stats: { int: 6, str: 7, spd: 6, dur: 7, nrg: 7, fgt: 4 },
    accent: "linear-gradient(135deg, #6b21a8 0%, #1e3a8a 100%)",
    affiliation: "Cosmic Entity / Shalla-Bal Herald",
    status: "COSMIC THREAT // EARTH-828",
    summary: "Sole survivor of the universe prior to the Big Bang who consumes life-bearing planets to sustain his cosmic hunger.",
    dossier: "Wields the Power Cosmic and dispatches Silver Surfer heralds ahead of his world-ship Taa II.",
    abilities: "Power Cosmic, Planetary Matter Conversion, Cosmic Awareness"
  },
  {
    id: "MV-014",
    cat: "HEROES",
    universe: "Earth-616",
    name: "Sentry / The Void",
    alias: "Robert Reynolds",
    power: 97,
    stats: { int: 4, str: 7, spd: 7, dur: 7, nrg: 7, fgt: 4 },
    accent: "linear-gradient(135deg, #eab308 0%, #09090b 100%)",
    affiliation: "Thunderbolts* / New Avengers",
    status: "ACTIVE // VOLATILE",
    summary: "Possesses the power of a million exploding suns, balanced against his dark shadow persona, The Void.",
    dossier: "Every act of heroism performed by the Sentry generates an equal act of devastation by The Void.",
    abilities: "Solar Energy Projection, Flight, Molecular Reconstruction, Darkforce Manifestation"
  },
  {
    id: "SW-005",
    cat: "HEROES",
    universe: "Earth-828",
    name: "Reed Richards",
    alias: "Mister Fantastic",
    power: 93,
    stats: { int: 7, str: 3, spd: 3, dur: 5, nrg: 3, fgt: 4 },
    accent: "linear-gradient(135deg, #0284c7 0%, #1e3a8a 100%)",
    affiliation: "Fantastic Four / Future Foundation",
    status: "ACTIVE // LIFE RAFT ARCHITECT",
    summary: "The multiverse's preeminent scientific mind who engineers the Life Raft vessel to survive the final Incursion.",
    dossier: "Alongside Franklin Richards and Molecule Man, Reed restores the destroyed multiverse after Secret Wars.",
    abilities: "Level-7 Super-Genius Intellect, Elastic Physiology, Multiversal Engineering"
  },
  {
    id: "SW-006",
    cat: "HEROES",
    universe: "Earth-616",
    name: "Miles Morales",
    alias: "Spider-Man (Earth-1610 -> 616)",
    power: 88,
    stats: { int: 4, str: 4, spd: 5, dur: 4, nrg: 4, fgt: 4 },
    accent: "linear-gradient(135deg, #18181b 0%, #dc2626 100%)",
    affiliation: "Champions / Spider-Society",
    status: "ACTIVE // TRANSFERRED TO 616",
    summary: "Survived the destruction of Earth-1610 aboard the Cabal's Life Raft and was integrated into Earth-616 following Secret Wars.",
    dossier: "Wields bio-electric Venom Blasts and active camouflage alongside classic spider abilities.",
    abilities: "Bio-Electric Venom Strike, Active Camouflage, Spider-Sense"
  },
  {
    id: "MV-002",
    cat: "HEROES",
    universe: "Earth-616",
    name: "Spider-Man",
    alias: "Peter Parker",
    power: 87,
    stats: { int: 5, str: 4, spd: 5, dur: 4, nrg: 2, fgt: 5 },
    accent: "linear-gradient(135deg, #b91c1c 0%, #1e3a8a 100%)",
    affiliation: "New York Vigilante",
    status: "ACTIVE // IDENTITY ERASED",
    summary: "Operating solo in New York after Doctor Strange's multiversal memory spell erased Peter Parker from public record.",
    dossier: "Retains full spider-totem strength, precognitive Spider-Sense, and custom web-fluid chemistry.",
    abilities: "Precognitive Spider-Sense, Superhuman Strength & Agility, Synthetic Web-Shooters"
  },
  {
    id: "MV-005",
    cat: "HEROES",
    universe: "Earth-10005",
    name: "Deadpool & Wolverine",
    alias: "Wade Wilson & Logan",
    power: 89,
    stats: { int: 3, str: 4, spd: 4, dur: 7, nrg: 1, fgt: 7 },
    accent: "linear-gradient(135deg, #991b1b 0%, #a16207 100%)",
    affiliation: "Earth-10005 / TVA Freelancers",
    status: "ACTIVE // ANCHOR RESTORED",
    summary: "Stabilized Earth-10005 by surviving the Time Ripper matter-antimatter surge inside the Time Variance Authority.",
    dossier: "Both operatives possess regenerative healing factors capable of withstanding lethal temporal radiation.",
    abilities: "Regenerative Healing Factor, Adamantium Claws, Twin Katanas"
  },
  {
    id: "MV-007",
    cat: "HEROES",
    universe: "Earth-616",
    name: "Doctor Strange",
    alias: "Stephen Strange",
    power: 94,
    stats: { int: 5, str: 2, spd: 3, dur: 4, nrg: 7, fgt: 5 },
    accent: "linear-gradient(135deg, #1d4ed8 0%, #7f1d1d 100%)",
    affiliation: "Masters of the Mystic Arts",
    status: "OFF-WORLD // DARK DIMENSION",
    summary: "Manifested a third eye after dreamwalking via the Darkhold; departed with Clea to repair a catastrophic incursion.",
    dossier: "Former Sorcerer Supreme of Earth-616 and guardian of the New York Sanctum.",
    abilities: "Eldritch Sorcery, Sling Ring Portals, Astral Form, Dreamwalking"
  },
  {
    id: "MV-015",
    cat: "ARTIFACTS",
    universe: "Earth-616",
    name: "The Infinity Stones",
    alias: "Space, Mind, Reality, Power, Time, Soul",
    power: 99,
    stats: { int: 5, str: 7, spd: 7, dur: 7, nrg: 7, fgt: 1 },
    accent: "linear-gradient(135deg, #2563eb 0%, #9333ea 100%)",
    affiliation: "Cosmic Singularities (Inert in TVA)",
    status: "ATOMIZED IN EARTH-616",
    summary: "Six elemental singularities forged at the dawn of creation, each governing a fundamental aspect of existence.",
    dossier: "Only function within their home universe; rendered powerless paperweights inside the TVA.",
    abilities: "Universal Reality Rewrite, Temporal Loops, Teleportation, Infinite Energy"
  },
  {
    id: "MV-009",
    cat: "ARTIFACTS",
universe: "TVA / Void",
name: "The Time Ripper",
alias: "TVA Timeline Erasure Engine",
power: 96,
stats: { int: 4, str: 1, spd: 7, dur: 5, nrg: 7, fgt: 1 },
accent: "linear-gradient(135deg, #7c2d12 0%, #09090b 100%)",
affiliation: "Rogue TVA Tech",
status: "DESTROYED // OVERLOADED",
summary: "A forbidden TVA superweapon capable of pruning an entire branching timeline to its baseline in under two minutes.",
dossier: "Overloaded when Deadpool and Wolverine bridged its positive and negative matter feeds.",
abilities: "Instant Timeline Pruning, Matter-Antimatter Annihilation"
},
{
id: "MV-010",
cat: "ARTIFACTS",
universe: "Earth-616",
name: "The Darkhold",
alias: "Book of the Damned",
power: 95,
stats: { int: 6, str: 1, spd: 2, dur: 5, nrg: 7, fgt: 1 },
accent: "linear-gradient(135deg, #450a0a 0%, #000000 100%)",
affiliation: "Chthon / Mount Wundagore",
status: "ERADICATED ACROSS ALL REALITIES",
summary: "Ancient grimoire of dark chaos spells transcribed from Mount Wundagore that corrupts every reader.",
dossier: "Grants access to Dreamwalking—possessing an alternate variant across the multiverse.",
abilities: "Multiversal Dreamwalking, Soul Corruption, Chaos Incantations"
},
{
id: "SW-004",
cat: "REALITIES",
universe: "Battleworld",
name: "Battleworld (41 Domains)",
alias: "Patchwork Secret Wars Planet",
power: 99,
stats: { int: 5, str: 7, spd: 5, dur: 7, nrg: 7, fgt: 5 },
accent: "linear-gradient(135deg, #991b1b 0%, #78350f 100%)",
affiliation: "Doomstadt / The Shield / Thor Corps",
status: "POST-INCURSION REALITY",
summary: "A single planet forged from surviving shards of destroyed Earths, separated by The Shield wall holding back Ultron drones and zombies.",
dossier: "Includes Earth-616 Manhattan, Earth-1610 Ultimate Manhattan, and the Deadlands.",
abilities: "41 Contained Realities, Policed by the Thor Corps"
},
{
id: "MV-011",
cat: "REALITIES",
universe: "Earth-616",
name: "Earth-616 (Sacred Timeline)",
alias: "Prime MCU Continuity",
power: 92,
stats: { int: 5, str: 5, spd: 5, dur: 5, nrg: 6, fgt: 6 },
accent: "linear-gradient(135deg, #0369a1 0%, #111827 100%)",
affiliation: "Avengers / Wakanda / Kamar-Taj",
status: "HIGH INCURSION RISK",
summary: "The primary reality of the Avengers, Wakanda, New Asgard, and Kamar-Taj.",
dossier: "Experiencing weakened dimensional boundaries following the Statue of Liberty rift.",
abilities: "Home to Earth's Mightiest Heroes & Vibranium Deposits"
},
{
id: "MV-012",
cat: "REALITIES",
universe: "Earth-828",
name: "Earth-828 (Retro-Future)",
alias: "Fantastic Four Reality",
power: 90,
stats: { int: 7, str: 4, spd: 5, dur: 5, nrg: 5, fgt: 4 },
accent: "linear-gradient(135deg, #0284c7 0%, #1e293b 100%)",
affiliation: "Baxter Building / Future Foundation",
status: "MONITORED // GALACTUS SECTOR",
summary: "A 1960s-inspired retro-futuristic universe protected by Reed Richards, Sue Storm, Johnny Storm, and Ben Grimm.",
dossier: "Features advanced spaceflight technology and early warning sensors tracking Galactus.",
abilities: "Cosmic-Ray Enhanced Heroes, Interdimensional Bridge Research"
}
);var mcuTimelineData = new Array(
  { phase: "Phase 1", chrono: 3, title: "Iron Man", date: "May 2, 2008", type: "Movie" },
  { phase: "Phase 1", chrono: 4, title: "The Incredible Hulk", date: "June 13, 2008", type: "Movie" },
  { phase: "Phase 1", chrono: 5, title: "Iron Man 2", date: "May 7, 2010", type: "Movie" },
  { phase: "Phase 1", chrono: 6, title: "Thor", date: "May 6, 2011", type: "Movie" },
  { phase: "Phase 1", chrono: 1, title: "Captain America: The First Avenger", date: "July 22, 2011", type: "Movie" },
  { phase: "Phase 1", chrono: 7, title: "The Avengers", date: "May 4, 2012", type: "Movie" },

  { phase: "Phase 2", chrono: 8, title: "Iron Man 3", date: "May 3, 2013", type: "Movie" },
  { phase: "Phase 2", chrono: 9, title: "Thor: The Dark World", date: "November 8, 2013", type: "Movie" },
  { phase: "Phase 2", chrono: 10, title: "Captain America: The Winter Soldier", date: "April 4, 2014", type: "Movie" },
  { phase: "Phase 2", chrono: 11, title: "Guardians of the Galaxy", date: "August 1, 2014", type: "Movie" },
  { phase: "Phase 2", chrono: 13, title: "Avengers: Age of Ultron", date: "May 1, 2015", type: "Movie" },
  { phase: "Phase 2", chrono: 14, title: "Ant-Man", date: "July 17, 2015", type: "Movie" },

  { phase: "Phase 3", chrono: 15, title: "Captain America: Civil War", date: "May 6, 2016", type: "Movie" },
  { phase: "Phase 3", chrono: 19, title: "Doctor Strange", date: "November 4, 2016", type: "Movie" },
  { phase: "Phase 3", chrono: 12, title: "Guardians of the Galaxy Vol. 2", date: "May 5, 2017", type: "Movie" },
  { phase: "Phase 3", chrono: 18, title: "Spider-Man: Homecoming", date: "July 7, 2017", type: "Movie" },
  { phase: "Phase 3", chrono: 20, title: "Thor: Ragnarok", date: "November 3, 2017", type: "Movie" },
  { phase: "Phase 3", chrono: 17, title: "Black Panther", date: "February 16, 2018", type: "Movie" },
  { phase: "Phase 3", chrono: 22, title: "Avengers: Infinity War", date: "April 27, 2018", type: "Movie" },
  { phase: "Phase 3", chrono: 21, title: "Ant-Man and the Wasp", date: "July 6, 2018", type: "Movie" },
  { phase: "Phase 3", chrono: 2, title: "Captain Marvel", date: "March 8, 2019", type: "Movie" },
  { phase: "Phase 3", chrono: 23, title: "Avengers: Endgame", date: "April 26, 2019", type: "Movie" },
  { phase: "Phase 3", chrono: 26, title: "Spider-Man: Far From Home", date: "July 2, 2019", type: "Movie" },

  { phase: "Phase 4", chrono: 25, title: "WandaVision", date: "January 15, 2021", type: "Disney+ Series" },
  { phase: "Phase 4", chrono: 27, title: "The Falcon and the Winter Soldier", date: "March 19, 2021", type: "Disney+ Series" },
  { phase: "Phase 4", chrono: 24, title: "Loki (Season 1)", date: "June 9, 2021", type: "Disney+ Series" },
  { phase: "Phase 4", chrono: 16, title: "Black Widow", date: "July 9, 2021", type: "Movie" },
  { phase: "Phase 4", chrono: 28, title: "Shang-Chi and the Legend of the Ten Rings", date: "September 3, 2021", type: "Movie" },
  { phase: "Phase 4", chrono: 29, title: "Eternals", date: "November 5, 2021", type: "Movie" },
  { phase: "Phase 4", chrono: 30, title: "Spider-Man: No Way Home", date: "December 17, 2021", type: "Movie" },
  { phase: "Phase 4", chrono: 31, title: "Doctor Strange in the Multiverse of Madness", date: "May 6, 2022", type: "Movie" },
  { phase: "Phase 4", chrono: 32, title: "Thor: Love and Thunder", date: "July 8, 2022", type: "Movie" },
  { phase: "Phase 4", chrono: 33, title: "Black Panther: Wakanda Forever", date: "November 11, 2022", type: "Movie" },

  { phase: "Phase 5", chrono: 34, title: "Ant-Man and the Wasp: Quantumania", date: "February 17, 2023", type: "Movie" },
  { phase: "Phase 5", chrono: 35, title: "Guardians of the Galaxy Vol. 3", date: "May 5, 2023", type: "Movie" },
  { phase: "Phase 5", chrono: 36, title: "Loki (Season 2)", date: "October 5, 2023", type: "Disney+ Series" },
  { phase: "Phase 5", chrono: 37, title: "The Marvels", date: "November 10, 2023", type: "Movie" },
  { phase: "Phase 5", chrono: 38, title: "Deadpool & Wolverine", date: "July 26, 2024", type: "Movie" },
  { phase: "Phase 5", chrono: 39, title: "Agatha All Along", date: "September 18, 2024", type: "Disney+ Series" },
  { phase: "Phase 5", chrono: 40, title: "Captain America: Brave New World", date: "February 14, 2025", type: "Movie" },
  { phase: "Phase 5", chrono: 41, title: "Daredevil: Born Again", date: "March 4, 2025", type: "Disney+ Series" },
  { phase: "Phase 5", chrono: 42, title: "Thunderbolts*", date: "May 2, 2025", type: "Movie" },

  { phase: "Phase 6", chrono: 43, title: "The Fantastic Four: First Steps", date: "July 25, 2025", type: "Movie" },
  { phase: "Phase 6", chrono: 44, title: "Spider-Man: Brand New Day", date: "July 31, 2026", type: "Movie" },
  { phase: "Phase 6", chrono: 45, title: "Avengers: Doomsday", date: "December 18, 2026", type: "Movie" },
  { phase: "Phase 6", chrono: 46, title: "Avengers: Secret Wars", date: "December 17, 2027", type: "Movie" }
);

var loreQuiz = new Array(
  {
    q: "Who channels the stolen power of the Beyonders to rule Battleworld in Secret Wars?",
    opts: new Array("Kang the Conqueror", "God Emperor Doom", "The Living Tribunal", "Thanos"),
    ans: 1
  },
  {
    q: "Which character serves as the living multiversal battery sustaining Battleworld?",
    opts: new Array("Molecule Man (Owen Reece)", "America Chavez", "Franklin Richards", "Silver Surfer"),
    ans: 0
  },
  {
    q: "What designation is given to the primary Sacred Timeline reality in the MCU?",
    opts: new Array("Earth-838", "Earth-1610", "Earth-616", "Earth-199999"),
    ans: 2
  },
  {
    q: "What happens to Infinity Stones when brought inside the Time Variance Authority (TVA)?",
    opts: new Array("They overload the Temporal Loom", "They become completely inert paperweights", "They create an Incursion", "They summon Alioth"),
    ans: 1
  }
);

var activeCat = "ALL";
var activeUni = "ALL";
var searchTerm = "";
var sortMode = "featured";
var savedIds = new Array();

try {
  var rawSaved = localStorage.getItem("marvel_codex_saved");
  if (rawSaved) savedIds = JSON.parse(rawSaved);
} catch (e) {}

function updateSavedCount() {
  document.getElementById("savedCount").textContent = savedIds.length;
}

function makeCell(label, val) {
  var cell = document.createElement("div");
  cell.className = "d-cell";
  var st = document.createElement("strong");
  st.textContent = label;
  var sp = document.createElement("span");
  sp.textContent = val;
  cell.appendChild(st);
  cell.appendChild(sp);
  return cell;
}

function renderCodex() {
  var grid = document.getElementById("codexGrid");
  var title = document.getElementById("gridTitle");
  grid.innerHTML = "";

  var filtered = codexEntries.filter(function(item) {
    var catOk = activeCat === "ALL" || (activeCat === "SAVED" ? savedIds.indexOf(item.id) !== -1 : item.cat === activeCat);
    var uniOk = activeUni === "ALL" || item.universe === activeUni;
    var qOk = !searchTerm ||
      item.name.toLowerCase().indexOf(searchTerm) !== -1 ||
      item.alias.toLowerCase().indexOf(searchTerm) !== -1 ||
      item.universe.toLowerCase().indexOf(searchTerm) !== -1 ||
      item.summary.toLowerCase().indexOf(searchTerm) !== -1;
    return catOk && uniOk && qOk;
  });

  if (sortMode === "power") filtered.sort(function(a, b) { return b.power - a.power; });
  if (sortMode === "alpha") filtered.sort(function(a, b) { return a.name.localeCompare(b.name); });

  title.textContent = (activeCat === "SAVED" ? "SAVED S.H.I.E.L.D. FILES" : "CLASSIFIED ARCHIVE FILES") + " (" + filtered.length + ")";

  filtered.forEach(function(item) {
    var card = document.createElement("article");
    card.className = "marvel-card";

    var banner = document.createElement("div");
    banner.className = "card-banner";
    banner.style.background = item.accent;

    var uTag = document.createElement("span");
    uTag.className = "card-uni-tag";
    uTag.textContent = item.universe;

    var pPill = document.createElement("span");
    pPill.className = "card-power-pill";
    pPill.textContent = "LVL " + item.power;

    var alias = document.createElement("div");
    alias.className = "card-alias";
    alias.textContent = item.alias;

    var name = document.createElement("h3");
    name.className = "card-name";
    name.textContent = item.name;

    banner.appendChild(uTag);
    banner.appendChild(pPill);
    banner.appendChild(alias);
    banner.appendChild(name);

    var details = document.createElement("div");
    details.className = "card-details";

    var sum = document.createElement("p");
    sum.className = "card-summary";
    sum.textContent = item.summary;

    var barWrap = document.createElement("div");
    barWrap.className = "stat-bar-wrap";
    var lRow = document.createElement("div");
    lRow.className = "stat-label-row";
    var s1 = document.createElement("span");
    s1.textContent = "THREAT / POWER INDEX";
    var s2 = document.createElement("span");
    s2.textContent = item.power + "/100";
    lRow.appendChild(s1);
    lRow.appendChild(s2);

    var track = document.createElement("div");
    track.className = "stat-track";
    var fill = document.createElement("div");
    fill.className = "stat-fill";
    fill.style.width = item.power + "%";
    track.appendChild(fill);
    barWrap.appendChild(lRow);
    barWrap.appendChild(track);

    details.appendChild(sum);
    details.appendChild(barWrap);

    var fBar = document.createElement("div");
    fBar.className = "card-footer-bar";

    var openTxt = document.createElement("span");
    openTxt.className = "open-file-text";
    openTxt.textContent = "ACCESS DOSSIER //";

    var isSaved = savedIds.indexOf(item.id) !== -1;
    var bmBtn = document.createElement("button");
    bmBtn.type = "button";
bmBtn.className = "bookmark-btn" + (isSaved ? " saved" : "");
bmBtn.textContent = isSaved ? "SAVED" : "+ SAVE";
bmBtn.onclick = function(e) {
e.stopPropagation();
var idx = savedIds.indexOf(item.id);
if (idx === -1) savedIds.push(item.id);
else savedIds.splice(idx, 1);
try { localStorage.setItem("marvel_codex_saved", JSON.stringify(savedIds)); } catch (err) {}
updateSavedCount();
renderCodex();
};
fBar.appendChild(openTxt);
fBar.appendChild(bmBtn);
card.appendChild(banner);
card.appendChild(details);
card.appendChild(fBar);
card.onclick = function() { openDossier(item); };
grid.appendChild(card);
});
}
function openDossier(item) {
document.getElementById("dossierCode").textContent = "CLASSIFIED FILE // " + item.id + " // " + item.universe.toUpperCase();
var box = document.getElementById("dossierContent");
box.innerHTML = "";
var h2 = document.createElement("h2");
h2.className = "dossier-title";
h2.textContent = item.name;
var sub = document.createElement("div");
sub.style.color = "#ec1d24";
sub.style.fontWeight = "700";
sub.style.letterSpacing = "1px";
sub.textContent = item.alias.toUpperCase() + " — " + item.status;
var metaGrid = document.createElement("div");
metaGrid.className = "dossier-grid";
metaGrid.appendChild(makeCell("REALITY", item.universe));
metaGrid.appendChild(makeCell("AFFILIATION", item.affiliation));
metaGrid.appendChild(makeCell("CLASSIFICATION", item.cat));
metaGrid.appendChild(makeCell("OVERALL RATING", item.power + " / 100"));
var p1 = document.createElement("p");
p1.style.color = "#e5e5e5";
p1.textContent = item.dossier;
var pgBox = document.createElement("div");
pgBox.className = "power-grid-box";
var pgHeader = document.createElement("div");
pgHeader.style.fontSize = "0.75rem";
pgHeader.style.fontWeight = "700";
pgHeader.style.color = "#f5b800";
pgHeader.style.letterSpacing = "1px";
pgHeader.textContent = "OFFICIAL MARVEL POWER GRID (SCALE 1–7)";
pgBox.appendChild(pgHeader);
var statMap = new Array(
{ label: "INTELLIGENCE", val: item.stats.int },
{ label: "STRENGTH", val: item.stats.str },
{ label: "SPEED", val: item.stats.spd },
{ label: "DURABILITY", val: item.stats.dur },
{ label: "ENERGY PROJECTION", val: item.stats.nrg },
{ label: "FIGHTING SKILLS", val: item.stats.fgt }
);
statMap.forEach(function(st) {
var r = document.createElement("div");
r.className = "pg-row";
var n = document.createElement("span");
n.className = "pg-name";
n.textContent = st.label;
var tr = document.createElement("div");
tr.className = "pg-track";
var fl = document.createElement("div");
fl.className = "pg-fill";
fl.style.width = ((st.val / 7) * 100) + "%";
tr.appendChild(fl);
var v = document.createElement("span");
v.className = "pg-val";
v.textContent = st.val + "/7";
r.appendChild(n);
r.appendChild(tr);
r.appendChild(v);
pgBox.appendChild(r);
});
var abBox = document.createElement("div");
abBox.className = "dossier-grid";
abBox.style.gridTemplateColumns = "1fr";
abBox.appendChild(makeCell("DOCUMENTED ABILITIES & TECH", item.abilities));
box.appendChild(h2);
box.appendChild(sub);
box.appendChild(metaGrid);
box.appendChild(p1);
box.appendChild(pgBox);
box.appendChild(abBox);
document.getElementById("dossierModal").classList.add("open");
}
// Live Countdowns (Doomsday & Secret Wars)
function updateCountdowns() {
var now = Date.now();
var dTarget = new Date("December 18, 2026 00:00:00").getTime();
var swTarget = new Date("December 17, 2027 00:00:00").getTime();
function fmt(ms) {
var diff = Math.max(0, ms);
var d = Math.floor(diff / 86400000);
var h = Math.floor((diff / 3600000) % 24);
var m = Math.floor((diff / 60000) % 60);
var s = Math.floor((diff / 1000) % 60);
return d + "D : " + h + "H : " + m + "M : " + s + "S";
}
document.getElementById("countdownDoomsday").textContent = fmt(dTarget - now);
document.getElementById("countdownSecretWars").textContent = fmt(swTarget - now);
}
updateCountdowns();
setInterval(updateCountdowns, 1000);
// Full Interactive Timeline (Release vs Chronological + Phase Filters)
document.getElementById("timelineBtn").onclick = function() {
document.getElementById("dossierCode").textContent = "T.V.A. TEMPORAL ARCHIVE // COMPLETE MCU TIMELINE";
var box = document.getElementById("dossierContent");
box.innerHTML = "";
var h2 = document.createElement("h2");
h2.className = "dossier-title";
h2.textContent = "COMPLETE MCU TIMELINE (MOVIES & SERIES)";
box.appendChild(h2);
var modeTabs = document.createElement("div");
modeTabs.className = "phase-tabs";
var phaseTabs = document.createElement("div");
phaseTabs.className = "phase-tabs";
var listBox = document.createElement("div");
var orderMode = "RELEASE";
var curPhase = "ALL";
function drawTimeline() {
listBox.innerHTML = "";
var filtered = mcuTimelineData.filter(function(item) {
if (curPhase === "ALL") return true;
if (curPhase === "SERIES") return item.type === "Disney+ Series";
return item.phase === curPhase;
});
if (orderMode === "CHRONO") {
filtered.sort(function(a, b) { return a.chrono - b.chrono; });
}
filtered.forEach(function(m, idx) {
var row = document.createElement("div");
row.className = "movie-row";
var left = document.createElement("div");
var st = document.createElement("strong");
st.textContent = "#" + (idx + 1) + "  " + m.title;
var sp = document.createElement("span");
sp.textContent = m.phase + " • " + m.type;
left.appendChild(st);
left.appendChild(sp);
var dt = document.createElement("div");
dt.className = "movie-date";
dt.textContent = m.date;
row.appendChild(left);
row.appendChild(dt);
listBox.appendChild(row);
});
}
new Array("RELEASE ORDER", "CHRONOLOGICAL ORDER").forEach(function(label, i) {
var b = document.createElement("button");
b.type = "button";
b.className = "phase-btn" + (i === 0 ? " active" : "");
b.textContent = label;
b.onclick = function() {
modeTabs.querySelectorAll(".phase-btn").forEach(function(x) { x.classList.remove("active"); });
b.classList.add("active");
orderMode = i === 0 ? "RELEASE" : "CHRONO";
drawTimeline();
};
modeTabs.appendChild(b);
});
new Array("ALL", "Phase 1", "Phase 2", "Phase 3", "Phase 4", "Phase 5", "Phase 6", "SERIES").forEach(function(ph, i) {
var b = document.createElement("button");
b.type = "button";
b.className = "phase-btn" + (i === 0 ? " active" : "");
b.textContent = ph.toUpperCase();
b.onclick = function() {
phaseTabs.querySelectorAll(".phase-btn").forEach(function(x) { x.classList.remove("active"); });
b.classList.add("active");
curPhase = ph;
drawTimeline();
};
phaseTabs.appendChild(b);
});
box.appendChild(modeTabs);
box.appendChild(phaseTabs);
box.appendChild(listBox);
drawTimeline();
document.getElementById("dossierModal").classList.add("open");
};
// Versus Arena
document.getElementById("versusBtn").onclick = function() {
document.getElementById("dossierCode").textContent = "S.H.I.E.L.D. TACTICAL SIMULATOR // VERSUS ARENA";
var box = document.getElementById("dossierContent");
box.innerHTML = "";
var h2 = document.createElement("h2");
h2.className = "dossier-title";
h2.textContent = "MULTIVERSE VERSUS SIMULATOR";
var vsRow = document.createElement("div");
vsRow.className = "vs-grid";
var sel1 = document.createElement("select");
sel1.className = "vs-select";
var sel2 = document.createElement("select");
sel2.className = "vs-select";
codexEntries.forEach(function(c, i) {
var o1 = document.createElement("option");
o1.value = i;
o1.textContent = c.name + " (" + c.universe + ")";
sel1.appendChild(o1);
var o2 = document.createElement("option");
o2.value = i;
o2.textContent = c.name + " (" + c.universe + ")";
if (i === 5) o2.selected = true;
sel2.appendChild(o2);
});
var vsMid = document.createElement("div");
vsMid.className = "vs-badge";
vsMid.textContent = "VS";
vsRow.appendChild(sel1);
vsRow.appendChild(vsMid);
vsRow.appendChild(sel2);
var resultBox = document.createElement("div");
resultBox.className = "dossier-grid";
resultBox.style.gridTemplateColumns = "1fr";
function runSim() {
resultBox.innerHTML = "";
var a = codexEntries[Number(sel1.value)];
var b = codexEntries[Number(sel2.value)];
var sumA = a.stats.int + a.stats.str + a.stats.spd + a.stats.dur + a.stats.nrg + a.stats.fgt;
var sumB = b.stats.int + b.stats.str + b.stats.spd + b.stats.dur + b.stats.nrg + b.stats.fgt;
var verdict = sumA > sumB
? a.name.toUpperCase() + " WINS (" + sumA + "/42 Grid Points vs " + sumB + "/42)"
: sumB > sumA
? b.name.toUpperCase() + " WINS (" + sumB + "/42 Grid Points vs " + sumA + "/42)"
: "OMEGA STALEMATE — TIED AT " + sumA + "/42 MARVEL POWER GRID POINTS";
resultBox.appendChild(makeCell("COMBAT SIMULATION VERDICT", verdict));
}
sel1.onchange = runSim;
sel2.onchange = runSim;
runSim();
box.appendChild(h2);
box.appendChild(vsRow);
box.appendChild(resultBox);
document.getElementById("dossierModal").classList.add("open");
};
// Marvel Nerd Lore Trivia Quiz
document.getElementById("quizBtn").onclick = function() {
document.getElementById("dossierCode").textContent = "T.V.A. CLEARANCE EXAM // LORE TRIVIA";
var box = document.getElementById("dossierContent");
box.innerHTML = "";
var h2 = document.createElement("h2");
h2.className = "dossier-title";
h2.textContent = "MULTIVERSE LORE CHALLENGE";
box.appendChild(h2);
var qIndex = 0;
var score = 0;
var qArea = document.createElement("div");
box.appendChild(qArea);
function renderQuestion() {
qArea.innerHTML = "";
if (qIndex >= loreQuiz.length) {
qArea.appendChild(makeCell("CLEARANCE EXAM COMPLETE", "Final Score: " + score + " / " + loreQuiz.length + (score === loreQuiz.length ? " — LEVEL 10 OMEGA AGENT!" : " — KEEP STUDYING THE ARCHIVES!")));
return;
}
var item = loreQuiz[qIndex];
var qTitle = document.createElement("p");
qTitle.style.fontWeight = "700";
qTitle.style.fontSize = "1.02rem";
qTitle.style.marginBottom = "10px";
qTitle.textContent = "Q" + (qIndex + 1) + ": " + item.q;
qArea.appendChild(qTitle);
item.opts.forEach(function(optText, idx) {
var btn = document.createElement("button");
btn.type = "button";
btn.className = "quiz-opt";
btn.textContent = optText;
btn.onclick = function() {
if (idx === item.ans) {
score++;
btn.classList.add("right");
} else {
btn.classList.add("wrong");
}
setTimeout(function() {
qIndex++;
renderQuestion();
}, 750);
};
qArea.appendChild(btn);
});
}
renderQuestion();
document.getElementById("dossierModal").classList.add("open");
};
// Update Log Modal (v1.0 -> v2.0)
document.getElementById("updatesBtn").onclick = function() {
document.getElementById("dossierCode").textContent = "S.H.I.E.L.D. SYSTEM CHANGELOG // VERSION HISTORY";
var box = document.getElementById("dossierContent");
box.innerHTML = "";
var h2 = document.createElement("h2");
h2.className = "dossier-title";
h2.textContent = "CODEX UPDATE LOG";
box.appendChild(h2);
var logs = new Array(
{
ver: "v2.0 • CURRENT RELEASE",
title: "Secret Wars Expansion, Full Timeline, Versus Arena & Tactical AI",
desc: "Added Secret Wars & Battleworld dossiers, complete 46-title MCU Release & Chronological Timeline, 6-stat Marvel Power Grids, Multiverse Versus Simulator, Lore Trivia Quiz, and the T.V.A. AI Assistant endorsed by Liquid AI."
},
{
ver: "v1.0 • INITIAL RELEASE",
title: "First Release — Core Multiverse Codex Launch",
desc: "Launched the official Marvel Multiverse Codex archive with Earth-616, Earth-838, and Earth-10005 character files, reality filters, search telemetry, and S.H.I.E.L.D. saved bookmarks."
}
);
logs.forEach(function(item) {
var card = document.createElement("div");
card.className = "log-entry";
var badge = document.createElement("span");
badge.className = "log-ver";
badge.textContent = item.ver;
var h3 = document.createElement("h3");
h3.textContent = item.title;
var p = document.createElement("p");
p.textContent = item.desc;
card.appendChild(badge);
card.appendChild(h3);
card.appendChild(p);
box.appendChild(card);
});
document.getElementById("dossierModal").classList.add("open");
};
// T.V.A. / S.H.I.E.L.D. AI Assistant
var aiDrawer = document.getElementById("aiDrawer");
var aiMessages = document.getElementById("aiMessages");
var aiInput = document.getElementById("aiInput");
function postAiMessage(text, who) {
var bubble = document.createElement("div");
bubble.className = "ai-msg " + who;
bubble.textContent = text;
aiMessages.appendChild(bubble);
aiMessages.scrollTop = aiMessages.scrollHeight;
}
postAiMessage("T.V.A. & S.H.I.E.L.D. Tactical AI online (Endorsed by Liquid AI). Ask me about any character, Battleworld, Infinity Stones, or the MCU movie timeline!", "bot");
function answerMarvelQuery(rawQuery) {
var q = rawQuery.trim();
var low = q.toLowerCase();
for (var i = 0; i < codexEntries.length; i++) {
var entry = codexEntries[i];
if (low.indexOf(entry.name.toLowerCase()) !== -1 || low.indexOf(entry.alias.toLowerCase()) !== -1) {
return "[" + entry.id + " • " + entry.universe + "]\n" +
entry.name + " (" + entry.alias + ") — Power Rating: " + entry.power + "/100.\n" +
entry.summary + "\nAbilities: " + entry.abilities + ".";
}
}
for (var j = 0; j < mcuTimelineData.length; j++) {
var m = mcuTimelineData[j];
if (low.indexOf(m.title.toLowerCase()) !== -1) {
return "[MCU TIMELINE // " + m.phase.toUpperCase() + "]\n" +
m.title + " (" + m.type + ") released on " + m.date + " (Chronological Order #" + m.chrono + ").";
}
}
if (low.indexOf("strongest") !== -1 || low.indexOf("most powerful") !== -1) {
return "Top-rated entities in the Codex (100/100 Power Index): God Emperor Doom, Molecule Man (Owen Reece), The Beyonders, and Loki (God of Stories).";
}
if (low.indexOf("next movie") !== -1 || low.indexOf("doomsday") !== -1) {
return "Next major Avengers event: Avengers: Doomsday arrives December 18, 2026, followed by Avengers: Secret Wars on December 17, 2027.";
}
if (low.indexOf("secret wars") !== -1 || low.indexOf("battleworld") !== -1) {
return "Secret Wars occurs after Reality Incursions destroy the Multiverse. God Emperor Doom channels the Beyonders' power through Molecule Man to rule Battleworld's 41 patchwork domains.";
}
if (low.indexOf("how many movies") !== -1 || low.indexOf("timeline") !== -1) {
return "The Complete MCU Timeline tracks 46 theatrical films and Disney+ series across Phases 1 through 6. Click 'Full Timeline' in the top bar to switch between Release and Chronological order!";
}
if (low.indexOf("liquid ai") !== -1) {
return "This Tactical AI assistant is powered by neural retrieval logic endorsed by Liquid AI (Liquid Create Lab).";
}
return "Archive match not found for '" + q + "'. Try asking about Doctor Doom, Scarlet Witch, Loki, Battleworld, Infinity Stones, or any MCU movie!";
}
document.getElementById("openAiBtn").onclick = function() { aiDrawer.classList.add("open"); aiInput.focus(); };
document.getElementById("closeAiBtn").onclick = function() { aiDrawer.classList.remove("open"); };
document.getElementById("aiForm").onsubmit = function(e) {
e.preventDefault();
var text = aiInput.value.trim();
if (!text) return;
aiInput.value = "";
postAiMessage(text, "user");
var reply = answerMarvelQuery(text);
setTimeout(function() { postAiMessage(reply, "bot"); }, 220);
};
document.getElementById("aiChips").onclick = function(e) {
if (e.target.tagName === "BUTTON") {
var q = e.target.getAttribute("data-q");
postAiMessage(q, "user");
var reply = answerMarvelQuery(q);
setTimeout(function() { postAiMessage(reply, "bot"); }, 220);
}
};
// Navigation & Filter Listeners
document.getElementById("catNav").onclick = function(e) {
if (e.target.classList.contains("nav-link")) {
document.querySelectorAll(".nav-link").forEach(function(b) { b.classList.remove("active"); });
e.target.classList.add("active");
activeCat = e.target.getAttribute("data-filter");
renderCodex();
}
};
document.getElementById("universeFilter").onclick = function(e) {
if (e.target.classList.contains("uni-chip")) {
document.querySelectorAll(".uni-chip").forEach(function(b) { b.classList.remove("active"); });
e.target.classList.add("active");
activeUni = e.target.getAttribute("data-uni");
renderCodex();
}
};
document.getElementById("codexSearch").addEventListener("input", function() {
searchTerm = this.value.toLowerCase().trim();
renderCodex();
});
document.getElementById("clearSearchBtn").onclick = function() {
document.getElementById("codexSearch").value = "";
searchTerm = "";
renderCodex();
};
document.getElementById("threatSort").onchange = function() {
sortMode = this.value;
renderCodex();
};
document.getElementById("watchlistBtn").onclick = function() {
document.querySelectorAll(".nav-link").forEach(function(b) { b.classList.remove("active"); });
activeCat = "SAVED";
renderCodex();
};
document.getElementById("closeDossierBtn").onclick = function() {
document.getElementById("dossierModal").classList.remove("open");
};
document.getElementById("dossierModal").onclick = function(e) {
if (e.target.id === "dossierModal") document.getElementById("dossierModal").classList.remove("open");
};
updateSavedCount();
renderCodex();
