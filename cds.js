const DRUGS = [
  { generic: "methyltestosterone", brand: "None listed", category: "Androgens", rawTrimester: "All", phaseTag: "All" },
  { generic: "testosterone", brand: "Androderm, Androgel, Fortesta, Testim", category: "Androgens", rawTrimester: "All", phaseTag: "All" },
  { generic: "testosterone cypionate", brand: "Depo-testosterone", category: "Androgens", rawTrimester: "All", phaseTag: "All" },
  { generic: "testosterone enanthate", brand: "Xyosted", category: "Androgens", rawTrimester: "All", phaseTag: "All" },
  { generic: "griseofulvin", brand: "Gris-Peg", category: "Anti-infectives", rawTrimester: "All", phaseTag: "All" },
  { generic: "metronidazole", brand: "Flagyl", category: "Anti-infectives", rawTrimester: "1st trimester for trichomoniasis", phaseTag: "1st trimester / early pregnancy" },
  { generic: "nitrofurantoin", brand: "Macrobid, Macrodantin", category: "Anti-infectives", rawTrimester: "Pregnancy at term (38-42 wks)", phaseTag: "At term" },
  { generic: "ribavirin", brand: "Virazole", category: "Anti-infectives", rawTrimester: "All", phaseTag: "All" },
  { generic: "sulfadiazine", brand: "None listed", category: "Anti-infectives", rawTrimester: "Pregnancy at term", phaseTag: "At term" },
  { generic: "sulfamethoxazole/trimethoprim", brand: "Bactrim", category: "Anti-infectives", rawTrimester: "Advise patients of the potential risk of embryo-fetal toxicity", phaseTag: "Risk advisory" },
  { generic: "tinidazole", brand: "Tindamax", category: "Anti-infectives", rawTrimester: "1st trimester", phaseTag: "1st trimester / early pregnancy" },
  { generic: "ambrisentan", brand: "Letairis", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "amlodipine/atorvastatin", brand: "Caduet", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "atorvastatin", brand: "Lipitor", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "bosentan", brand: "Tracleer", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "dipyridamole/aspirin", brand: "None listed", category: "Cardiovascular agents", rawTrimester: "3rd trimester", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "dronedarone", brand: "Multaq", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "ezetimibe/simvastatin", brand: "Vytorin", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "fluvastatin", brand: "Lescol XL", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "lovastatin", brand: "Altoprev", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "pitavastatin", brand: "Livalo", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "pravastatin", brand: "None listed", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "rosuvastatin", brand: "Crestor", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "simvastatin", brand: "Zocor", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "warfarin", brand: "None listed", category: "Cardiovascular agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "acitretin", brand: "None listed", category: "Dermatologic agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "diclofenac sodium (topical)", brand: "None listed", category: "Dermatologic agents", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "finasteride", brand: "Propecia", category: "Dermatologic agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "isotretinoin", brand: "Absorica, Claravis", category: "Dermatologic agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "silver sulfadiazine", brand: "Silvadene", category: "Dermatologic agents", rawTrimester: "Late pregnancy", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "tazarotene", brand: "Avage, Tazorac", category: "Dermatologic agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "all oral contraceptives", brand: "Class warning", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "all hormone replacement therapies", brand: "Class warning", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "cetrorelix", brand: "Cetrotide", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "choriogonadotropin alfa", brand: "Ovidrel", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "clomiphene", brand: "Clomid, Serophene", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "follitropin alfa", brand: "Gonal-F", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "follitropin beta", brand: "Follistim", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "ganirelix acetate", brand: "None listed", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "goserelin", brand: "Zoladex", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "leuprolide acetate", brand: "Lupron Depot, Eligard", category: "OB/GYN / Oncology agents", rawTrimester: "All or advise patients of the potential risk of embryo-fetal toxicity depending on product", phaseTag: "All" },
  { generic: "medroxyprogesterone acetate", brand: "Depo-SubQ Provera", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "menotropins", brand: "Menopur, Repronex", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "methylergonovine", brand: "Methergine", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "mifepristone", brand: "Mifeprex", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "nafarelin acetate", brand: "Synarel", category: "OB/GYN", rawTrimester: "All", phaseTag: "All" },
  { generic: "abiraterone acetate", brand: "Zytiga", category: "Oncology agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "bexarotene", brand: "Targretin", category: "Oncology agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "bicalutamide", brand: "Casodex", category: "Oncology agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "degarelix", brand: "Firmagon", category: "Oncology agents", rawTrimester: "Advise patients of the potential risk of embryo-fetal toxicity", phaseTag: "Risk advisory" },
  { generic: "fluorouracil", brand: "Efudex", category: "Oncology agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "lenalidomide", brand: "Revlimid", category: "Oncology agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "methotrexate", brand: "Trexall, Rasuvo", category: "Oncology agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "raloxifene", brand: "Evista", category: "Oncology agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "thalidomide", brand: "Thalomid", category: "Oncology agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "triptorelin pamoate", brand: "Trelstar", category: "Oncology agents", rawTrimester: "Advise patients of the potential risk of embryo-fetal toxicity", phaseTag: "Risk advisory" },
  { generic: "acetaminophen/aspirin/caffeine", brand: "Excedrin Migraine", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "aspirin", brand: "Bayer, Ecotrin, Durlaza", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "aspirin/caffeine/salicylamide", brand: "BC Original Formula, BC Arthritis Strength", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "butalbital/aspirin/caffeine", brand: "Fiorinal", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "butalbital/aspirin/caffeine/codeine", brand: "None listed", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "carisoprodol/aspirin/codeine", brand: "None listed", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "celecoxib", brand: "Celebrex", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "choline magnesium trisalicylate", brand: "None listed", category: "Pain management", rawTrimester: "Pregnancy at term", phaseTag: "At term" },
  { generic: "diclofenac potassium", brand: "Zipsor, Cataflam", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "diclofenac sodium/misoprostol", brand: "Arthrotec", category: "Pain management", rawTrimester: "All", phaseTag: "All" },
  { generic: "diflunisal", brand: "None listed", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "dihydroergotamine mesylate", brand: "Trudhesa, Migranal, D.H.E. 45", category: "Pain management", rawTrimester: "All", phaseTag: "All" },
  { generic: "ergotamine tartrate/caffeine", brand: "Cafergot", category: "Pain management", rawTrimester: "All", phaseTag: "All" },
  { generic: "etodolac", brand: "None listed", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "fenoprofen calcium", brand: "Nalfon", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "flurbiprofen", brand: "None listed", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "hydrocodone bitartrate/ibuprofen", brand: "Vicoprofen, Ibudone", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "ibuprofen", brand: "Advil, Caldolor, Motrin, Motrin Migraine Pain", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "ibuprofen/famotidine", brand: "Duexis", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "ketoprofen", brand: "None listed", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "ketorolac", brand: "None listed", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "mefenamic acid", brand: "Ponstel", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "meloxicam", brand: "Mobic", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "nabumetone", brand: "None listed", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "naproxen sodium", brand: "Aleve, Naprelan", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "naproxen/esomeprazole", brand: "Vimovo", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "oxaprozin", brand: "Daypro", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "piroxicam", brand: "Feldene", category: "Pain management", rawTrimester: "Late pregnancy (>=30 wks)", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "salsalate", brand: "None listed", category: "Pain management", rawTrimester: "Late pregnancy", phaseTag: "3rd trimester / late pregnancy" },
  { generic: "estazolam", brand: "None listed", category: "Psychotropic agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "flurazepam", brand: "None listed", category: "Psychotropic agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "hydroxyzine", brand: "Vistaril", category: "Psychotropic agents", rawTrimester: "Early pregnancy", phaseTag: "1st trimester / early pregnancy" },
  { generic: "temazepam", brand: "Restoril", category: "Psychotropic agents", rawTrimester: "All", phaseTag: "All" },
  { generic: "acetohydroxamic acid", brand: "Lithostat", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "benzphetamine", brand: "Didrex", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "denosumab", brand: "Prolia", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "dutasteride", brand: "Avodart", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "dutasteride/tamsulosin", brand: "Jalyn", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "finasteride", brand: "Proscar", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "histrelin acetate", brand: "Supprelin LA, Vantas", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "leflunomide", brand: "Arava", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "megestrol acetate", brand: "Megace ES, Megace Suspension", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "miglustat", brand: "Zavesca", category: "Others", rawTrimester: "Advise patients of the potential risk of embryo-fetal toxicity", phaseTag: "Risk advisory" },
  { generic: "misoprostol", brand: "Cytotec", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "orlistat", brand: "Xenical", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "probenecid/colchicine", brand: "None listed", category: "Others", rawTrimester: "All", phaseTag: "All" },
  { generic: "tesamorelin", brand: "Egrifta", category: "Others", rawTrimester: "All", phaseTag: "All" }
];

const phaseSelect = document.getElementById("phase-select");
const searchInput = document.getElementById("search-input");
const medicationInput = document.getElementById("medication-input");
const screenForm = document.getElementById("screen-form");
const loadSampleBtn = document.getElementById("load-sample-btn");
const datasetCount = document.getElementById("dataset-count");
const summaryCards = document.getElementById("summary-cards");
const screenResults = document.getElementById("screen-results");
const tableBody = document.getElementById("table-body");
const tableStatus = document.getElementById("table-status");

const phaseMap = {
  all: ["All"],
  first: ["All", "1st trimester / early pregnancy"],
  second: ["All"],
  third: ["All", "3rd trimester / late pregnancy"],
  term: ["All", "At term"]
};

function normalize(text) {
  return String(text || "").trim().toLowerCase();
}

function buildAliases(entry) {
  return [entry.generic, entry.brand, entry.category, entry.rawTrimester]
    .join(" | ")
    .split(/[,|]/)
    .map((item) => normalize(item))
    .filter(Boolean);
}

function matchesSelectedPhase(entry, phase) {
  if (phase === "all") return true;
  return phaseMap[phase].includes(entry.phaseTag);
}

function matchesSearch(entry, query) {
  if (!query) return true;
  const haystack = `${entry.generic} ${entry.brand} ${entry.category} ${entry.rawTrimester} ${entry.phaseTag}`.toLowerCase();
  return haystack.includes(query);
}

function parseMedicationList(value) {
  return value
    .split(/[\n,;]/)
    .map((item) => normalize(item))
    .filter(Boolean);
}

function findEntryForMedication(medication) {
  return DRUGS.find((entry) => buildAliases(entry).some((alias) => alias === medication || alias.includes(medication) || medication.includes(alias)));
}

function renderSummary(total, matched, contraindicated) {
  summaryCards.innerHTML = [
    { label: "Visible in table", value: total },
    { label: "Medication matches", value: matched },
    { label: "Contraindicated now", value: contraindicated }
  ]
    .map((card) => `
      <article class="summary-card">
        <strong>${card.value}</strong>
        <p>${card.label}</p>
      </article>
    `)
    .join("");
}

function renderScreenResults(results, phase) {
  if (!results.length) {
    screenResults.innerHTML = `<div class="empty-state">Enter medications and run the CDS check to see contraindication matches for the selected pregnancy phase.</div>`;
    return;
  }

  const contraindicatedNow = phaseMap[phase].concat("Risk advisory");
  screenResults.innerHTML = results.map((result) => {
    if (!result.entry) {
      return `
        <article class="result-card neutral">
          <h3>${result.input}</h3>
          <p>No matching drug was found in the extracted knowledge base.</p>
        </article>
      `;
    }

    const isCurrentRisk = contraindicatedNow.includes(result.entry.phaseTag);
    return `
      <article class="result-card ${isCurrentRisk ? "critical" : "neutral"}">
        <div class="action-row">
          <h3>${result.entry.generic}</h3>
          <span class="badge">${isCurrentRisk ? "Contraindicated for selected phase" : "Stored entry found"}</span>
        </div>
        <p><strong>Brand:</strong> ${result.entry.brand}</p>
        <p><strong>Category:</strong> ${result.entry.category}</p>
        <p><strong>Chart trimester:</strong> ${result.entry.rawTrimester}</p>
        <p><strong>Normalized phase:</strong> <span class="phase-pill">${result.entry.phaseTag}</span></p>
      </article>
    `;
  }).join("");
}

function renderTable() {
  const query = normalize(searchInput.value);
  const phase = phaseSelect.value;
  const filtered = DRUGS.filter((entry) => matchesSearch(entry, query) && matchesSelectedPhase(entry, phase));

  tableStatus.textContent = `${filtered.length} of ${DRUGS.length} entries shown`;
  tableBody.innerHTML = filtered.map((entry) => `
    <tr>
      <td>${entry.generic}</td>
      <td>${entry.brand}</td>
      <td>${entry.category}</td>
      <td>${entry.rawTrimester}</td>
      <td><span class="phase-pill">${entry.phaseTag}</span></td>
    </tr>
  `).join("");

  renderSummary(filtered.length, 0, 0);
}

function handleScreen(event) {
  event.preventDefault();
  const phase = phaseSelect.value;
  const medications = parseMedicationList(medicationInput.value);
  const results = medications.map((input) => ({ input, entry: findEntryForMedication(input) }));
  const matched = results.filter((item) => item.entry).length;
  const contraindicated = results.filter((item) => item.entry && phaseMap[phase].concat("Risk advisory").includes(item.entry.phaseTag)).length;

  renderScreenResults(results, phase);
  renderSummary(
    DRUGS.filter((entry) => matchesSearch(entry, normalize(searchInput.value)) && matchesSelectedPhase(entry, phase)).length,
    matched,
    contraindicated
  );
}

loadSampleBtn.addEventListener("click", () => {
  medicationInput.value = ["warfarin", "ibuprofen", "hydroxyzine", "metronidazole", "acetaminophen"].join("\n");
});

searchInput.addEventListener("input", renderTable);
phaseSelect.addEventListener("change", renderTable);
screenForm.addEventListener("submit", handleScreen);

datasetCount.textContent = String(DRUGS.length);
renderTable();
renderScreenResults([], "all");
