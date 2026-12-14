/* KI-Kompass – Oberfläche. Kein Framework, keine Internetverbindung nötig. */
"use strict";

// ------------------------------------------------------------------ Texte
const T = {
  de: {
    skip: "Zum Inhalt springen", claim: "Die passende KI für deinen PC", quit: "Beenden", close: "Verstanden",
    s1: "Scannen", s2: "Dein PC", s3: "Empfehlung", s4: "Modelle vergleichen", s5: "Installieren",
    startTitel: "Welche KI läuft gut auf deinem PC?",
    startLead: "Der KI-Kompass prüft deine Hardware und sagt dir in einer Minute, welches lokale KI-Modell zu dir passt – und wie du es installierst.",
    startKnopf: "PC jetzt scannen",
    startA1: "Hardware scannen – dauert ein paar Sekunden",
    startA2: "Passendes Modell aussuchen – mit Vor- und Nachteilen",
    startA3: "Installieren – Schritt für Schritt erklärt",
    datenschutz: "Alles bleibt auf deinem Rechner. Es wird nichts hochgeladen.",
    scanLaeuft: "Ich schaue mir deinen PC an …",
    scanTeile: ["Betriebssystem", "Prozessor", "Arbeitsspeicher", "Grafikkarte", "Speicherplatz"],
    scanFehler: "Der Scan hat nicht geklappt: ",
    demoHinweis: "Beispiel-PC: Diese Werte stammen nicht von deinem Rechner (Demo-Modus).",
    pcTitel: "Das steckt in deinem PC",
    klasse: [
      ["Leider zu schwach für lokale KI", "Auf diesem Rechner passt kein Modell sinnvoll in den Speicher. Eine Online-KI ist hier die bessere Wahl."],
      ["Reicht für kleine KI-Modelle", "Kleine Modelle laufen – gut für einfache Fragen, kurze Texte und zum Ausprobieren."],
      ["Gut geeignet für lokale KI", "Mittlere Modelle laufen ordentlich. Das reicht für Alltag, Texte und einfache Programmieraufgaben."],
      ["Sehr gut geeignet", "Starke Modelle laufen flüssig – die Qualität kommt schon nah an bekannte Online-KIs heran."],
      ["Ein echtes KI-Kraftpaket", "Auch große Spitzenmodelle laufen. Du kannst praktisch alles ausprobieren."],
    ],
    teilOs: "System", teilCpu: "Prozessor", teilRam: "Arbeitsspeicher (RAM)", teilGpu: "Grafikkarte", teilDisk: "Freier Speicherplatz",
    kerne: (k, t) => `${k ? k + " Kerne, " : ""}${t} Threads`,
    keineGpu: "Keine eigene Grafikkarte", gpuIntegriert: "im Prozessor eingebaut – zählt für KI kaum",
    gpuApple: "Apple-Chip: Grafik und Arbeitsspeicher teilen sich den Speicher – ideal für KI",
    vramUnbekannt: "Grafikspeicher unbekannt",
    platzTitel: "So viel Platz hat eine KI bei dir",
    platzText: "Ein KI-Modell muss komplett in den Speicher passen. Am schnellsten ist der Speicher der Grafikkarte, der Arbeitsspeicher springt ein, wenn es eng wird – dann wird es langsamer.",
    sbGpu: "Grafikkarte (schnell)", sbRam: "Arbeitsspeicher (langsamer)", sbApple: "Apple-Chip (schnell)",
    nurCpu: "Ohne eigene Grafikkarte rechnet der Prozessor. Das klappt, ist aber deutlich langsamer.",
    warnAvx: "Dein Prozessor kann kein „AVX2“. Viele KI-Programme (z. B. LM Studio) starten deshalb nicht oder laufen sehr langsam.",
    warnDisk: (g) => `Nur noch ${g} GB frei. Modelle sind 1–20 GB groß – räume eventuell etwas Platz frei.`,
    warnAmd: "AMD-Grafikkarte: LM Studio nutzt sie am zuverlässigsten (über „Vulkan“). Ollama unterstützt nicht jedes AMD-Modell.",
    warnIntel: "Intel-Arc-Grafikkarte: Am einfachsten klappt das mit LM Studio.",
    zurEmpfehlung: "Zur Empfehlung", zurueck: "Zurück", neuScannen: "Neu scannen",
    tippTitel: "Unser Tipp für dich",
    tippWarum: "Warum dieses Modell?",
    tippWarumText: (f) => `Es ist das stärkste Allround-Modell, das auf deinem PC flüssig läuft. ${f}`,
    kzTempo: "Geschwindigkeit (geschätzt)", kzGroesse: "Download-Größe", kzSpeicher: "Braucht im Betrieb", kzOrt: "Läuft auf",
    kzLizenz: "Lizenz", kzHersteller: "Hersteller",
    installieren: "So installierst du es", vergleichen: "Alle Modelle vergleichen",
    altSchnell: "Klein & flott", altSchnellText: "Wenn es schnell gehen soll oder nebenbei laufen muss.",
    altMehr: "Mehr Qualität, etwas langsamer", altMehrText: "Klüger, braucht aber mehr Geduld.",
    zweckTitel: "Was möchtest du hauptsächlich machen?",
    kat: { alltag: "Alltag & Fragen", code: "Programmieren", bilder: "Bilder & Dokumente", denken: "Logik & Mathe", deutsch: "Deutsche Texte" },
    katLeer: "Für diesen Zweck läuft auf deinem PC leider kein passendes Modell flüssig.",
    platz: (n) => `Platz ${n}`,
    keinTipp: "Auf diesem PC läuft leider kein Modell in brauchbarer Geschwindigkeit.",
    modelleTitel: "Alle gängigen Modelle im Vergleich",
    modelleLead: "Jede Familie gibt es in mehreren Größen. Größer = klüger, aber langsamer und speicherhungriger. Die Ampel zeigt, wie gut jede Größe auf deinem PC läuft.",
    nurPassende: "Nur Modelle zeigen, die bei mir laufen",
    alle: "Alle", staerken: "Stärken", schwaechen: "Schwächen", idealFuer: "Ideal für",
    thVariante: "Größe", thDownload: "Download", thBeiDir: "Bei dir", thTempo: "Tempo",
    waehlen: "Wählen", gewaehlt: "Gewählt",
    stufen: ["Passt nicht", "Sehr langsam", "Langsam", "Gut nutzbar", "Flüssig", "Sehr flüssig"],
    ort: { gpu: "Grafikkarte", teilweise: "Grafikkarte + Prozessor", cpu: "Prozessor", apple: "Apple-Chip", passt_nicht: "–" },
    tokS: (n) => `≈ ${n} Token/s`,
    feat: { vision: "Versteht Bilder", tools: "Werkzeuge", thinking: "Denkmodus", audio: "Versteht Audio" },
    land: { US: "USA", CN: "China", FR: "Frankreich" },
    qualitaet: "Qualität",
    installTitel: "Installieren – Schritt für Schritt",
    deinModell: "Dein Modell", modellWechseln: "Anderes Modell wählen",
    programmTitel: "1. Programm aussuchen",
    programmLead: "Ein KI-Modell braucht ein Programm, das es ausführt. Alle hier sind kostenlos. Für den Anfang empfehlen wir LM Studio (nur Maus) oder Ollama (am verbreitetsten).",
    empfohlen: "Empfohlen", fortgeschritten: "Für Fortgeschrittene", nichtFuerMac: "Nicht für Intel-Macs",
    systemTitel: "2. Dein System", anleitungTitel: (p) => `3. Anleitung für ${p}`,
    erledigt: "Erledigt", kopieren: "Kopieren", kopiert: "Kopiert!",
    fortschritt: (a, b) => `${a} von ${b} Schritten erledigt`,
    schematisch: "Schematische Darstellung",
    geschafftTitel: "Geschafft – deine eigene KI läuft!",
    geschafftText: "Probier zum Start zum Beispiel diese Fragen aus:",
    beispiele: ["Erkläre mir in einfachen Worten, wie ein Kühlschrank funktioniert.", "Schreib eine freundliche E-Mail an meinen Vermieter wegen einer kaputten Heizung.", "Gib mir drei Ideen für ein schnelles Abendessen mit Nudeln."],
    vorteile: "Vorteile", nachteile: "Nachteile",
    beendet: "KI-Kompass wurde beendet. Du kannst dieses Fenster schließen.",
    fussText: (v, s) => `KI-Kompass ${v} · Modell-Daten Stand ${s} · Geschwindigkeiten sind Schätzungen · MIT-Lizenz`,
    glossar: {
      ram: ["Arbeitsspeicher (RAM)", "Der Arbeitsspeicher hält alles, was der Computer gerade benutzt. Passt ein KI-Modell nicht in die Grafikkarte, wird es hier abgelegt. Das funktioniert, ist aber langsamer."],
      vram: ["Grafikspeicher (VRAM)", "Der eigene Speicher der Grafikkarte. Er ist viel schneller als der Arbeitsspeicher – deshalb ist er für KI am wichtigsten. Je mehr GB, desto größere Modelle laufen flüssig."],
      cpu: ["Prozessor (CPU)", "Das „Gehirn“ des Computers. Ohne passende Grafikkarte rechnet er die KI selbst – das geht, aber langsamer. „AVX2“ ist eine Rechenerweiterung, die KI-Programme fast immer voraussetzen."],
      tempo: ["Geschwindigkeit", "Gemessen in Token pro Sekunde. Ein Token ist ein Wortteil (etwa ¾ Wort). Ab ca. 10 Token/s liest sich die Antwort angenehm mit, unter 5 wird es zäh. Unsere Werte sind Schätzungen aus Speichergröße und -tempo deiner Hardware – echte Werte können abweichen."],
      groesse: ["Modellgröße (z. B. 9b)", "Das „b“ steht für Milliarden (billions) Parameter – grob die Menge an gelerntem Wissen. Mehr ist klüger, braucht aber mehr Speicher. „35b-a3b“ heißt: 35 Milliarden insgesamt, aber pro Wort rechnen nur 3 Milliarden – so ein Modell (MoE) ist schneller, als die Größe vermuten lässt."],
      qualitaet: ["Qualität", "Unsere Einschätzung von 1 bis 10, wie klug ein Modell im Alltag wirkt – zusammengefasst aus Größe, Alter und bekannten Tests. Kein offizieller Wert, aber eine gute Orientierung."],
    },
  },
  en: {
    skip: "Skip to content", claim: "The right AI for your PC", quit: "Quit", close: "Got it",
    s1: "Scan", s2: "Your PC", s3: "Recommendation", s4: "Compare models", s5: "Install",
    startTitel: "Which AI runs well on your PC?",
    startLead: "KI-Kompass checks your hardware and tells you within a minute which local AI model suits you – and how to install it.",
    startKnopf: "Scan my PC now",
    startA1: "Scan hardware – takes a few seconds",
    startA2: "Pick a suitable model – with pros and cons",
    startA3: "Install – explained step by step",
    datenschutz: "Everything stays on your computer. Nothing is uploaded.",
    scanLaeuft: "Looking at your PC …",
    scanTeile: ["Operating system", "Processor", "Memory", "Graphics card", "Disk space"],
    scanFehler: "The scan failed: ",
    demoHinweis: "Example PC: these values are not from your computer (demo mode).",
    pcTitel: "What's inside your PC",
    klasse: [
      ["Unfortunately too weak for local AI", "No model fits sensibly into memory on this computer. An online AI is the better choice here."],
      ["Enough for small AI models", "Small models run – fine for simple questions, short texts and trying things out."],
      ["Well suited for local AI", "Medium models run nicely. Enough for everyday use, writing and simple coding."],
      ["Very well suited", "Strong models run smoothly – quality comes close to well-known online AIs."],
      ["A true AI powerhouse", "Even large top models run. You can try practically everything."],
    ],
    teilOs: "System", teilCpu: "Processor", teilRam: "Memory (RAM)", teilGpu: "Graphics card", teilDisk: "Free disk space",
    kerne: (k, t) => `${k ? k + " cores, " : ""}${t} threads`,
    keineGpu: "No dedicated graphics card", gpuIntegriert: "built into the processor – hardly counts for AI",
    gpuApple: "Apple chip: graphics and memory share one pool – ideal for AI",
    vramUnbekannt: "Graphics memory unknown",
    platzTitel: "How much room an AI has on your PC",
    platzText: "An AI model has to fit completely into memory. Graphics memory is fastest; system memory helps out when space runs short – it gets slower then.",
    sbGpu: "Graphics card (fast)", sbRam: "System memory (slower)", sbApple: "Apple chip (fast)",
    nurCpu: "Without a dedicated graphics card the processor does the work. That works, but is clearly slower.",
    warnAvx: "Your processor does not support “AVX2”. Many AI apps (e.g. LM Studio) won't start or run very slowly.",
    warnDisk: (g) => `Only ${g} GB free. Models are 1–20 GB – you may want to free up some space.`,
    warnAmd: "AMD graphics card: LM Studio uses it most reliably (via “Vulkan”). Ollama does not support every AMD card.",
    warnIntel: "Intel Arc graphics card: easiest with LM Studio.",
    zurEmpfehlung: "See recommendation", zurueck: "Back", neuScannen: "Scan again",
    tippTitel: "Our pick for you",
    tippWarum: "Why this model?",
    tippWarumText: (f) => `It is the strongest all-round model that runs smoothly on your PC. ${f}`,
    kzTempo: "Speed (estimated)", kzGroesse: "Download size", kzSpeicher: "Needs while running", kzOrt: "Runs on",
    kzLizenz: "License", kzHersteller: "Maker",
    installieren: "How to install it", vergleichen: "Compare all models",
    altSchnell: "Small & quick", altSchnellText: "When it has to be fast or run on the side.",
    altMehr: "More quality, a bit slower", altMehrText: "Smarter, but needs more patience.",
    zweckTitel: "What do you mainly want to do?",
    kat: { alltag: "Everyday & questions", code: "Coding", bilder: "Images & documents", denken: "Logic & maths", deutsch: "German text" },
    katLeer: "Unfortunately no suitable model runs smoothly on your PC for this purpose.",
    platz: (n) => `#${n}`,
    keinTipp: "Unfortunately no model runs at a usable speed on this PC.",
    modelleTitel: "All common models compared",
    modelleLead: "Each family comes in several sizes. Bigger = smarter, but slower and hungrier for memory. The traffic light shows how well each size runs on your PC.",
    nurPassende: "Only show models that run on my PC",
    alle: "All", staerken: "Strengths", schwaechen: "Weaknesses", idealFuer: "Ideal for",
    thVariante: "Size", thDownload: "Download", thBeiDir: "On your PC", thTempo: "Speed",
    waehlen: "Choose", gewaehlt: "Chosen",
    stufen: ["Does not fit", "Very slow", "Slow", "Usable", "Smooth", "Very smooth"],
    ort: { gpu: "Graphics card", teilweise: "Graphics card + processor", cpu: "Processor", apple: "Apple chip", passt_nicht: "–" },
    tokS: (n) => `≈ ${n} tokens/s`,
    feat: { vision: "Understands images", tools: "Tools", thinking: "Thinking mode", audio: "Understands audio" },
    land: { US: "USA", CN: "China", FR: "France" },
    qualitaet: "Quality",
    installTitel: "Install – step by step",
    deinModell: "Your model", modellWechseln: "Choose another model",
    programmTitel: "1. Pick a program",
    programmLead: "An AI model needs a program that runs it. All of these are free. To start, we recommend LM Studio (mouse only) or Ollama (most widespread).",
    empfohlen: "Recommended", fortgeschritten: "Advanced", nichtFuerMac: "Not for Intel Macs",
    systemTitel: "2. Your system", anleitungTitel: (p) => `3. Guide for ${p}`,
    erledigt: "Done", kopieren: "Copy", kopiert: "Copied!",
    fortschritt: (a, b) => `${a} of ${b} steps done`,
    schematisch: "Schematic illustration",
    geschafftTitel: "Done – your own AI is running!",
    geschafftText: "To get started, try questions like these:",
    beispiele: ["Explain in simple words how a fridge works.", "Write a friendly email to my landlord about a broken heater.", "Give me three ideas for a quick pasta dinner."],
    vorteile: "Pros", nachteile: "Cons",
    beendet: "KI-Kompass has been closed. You can close this window.",
    fussText: (v, s) => `KI-Kompass ${v} · model data as of ${s} · speeds are estimates · MIT license`,
    glossar: {
      ram: ["Memory (RAM)", "System memory holds everything the computer is currently using. If an AI model does not fit into the graphics card, it goes here. That works, but is slower."],
      vram: ["Graphics memory (VRAM)", "The graphics card's own memory. It is much faster than system memory – which makes it the most important part for AI. The more GB, the bigger the models that run smoothly."],
      cpu: ["Processor (CPU)", "The computer's “brain”. Without a suitable graphics card it computes the AI itself – that works, but slower. “AVX2” is an instruction extension that AI apps almost always require."],
      tempo: ["Speed", "Measured in tokens per second. A token is part of a word (about ¾ of a word). From about 10 tokens/s you can comfortably read along; below 5 it gets sluggish. Our numbers are estimates from your hardware's memory size and speed – real values may differ."],
      groesse: ["Model size (e.g. 9b)", "The “b” stands for billions of parameters – roughly the amount of learned knowledge. More is smarter but needs more memory. “35b-a3b” means 35 billion in total, but only 3 billion work per word – such a model (MoE) is faster than its size suggests."],
      qualitaet: ["Quality", "Our 1–10 estimate of how smart a model feels in everyday use – combining size, age and known tests. Not an official value, but a good guide."],
    },
  },
};

// ------------------------------------------------------------------ Zustand
const Z = {
  lang: localStorage.getItem("kk-lang") || ((navigator.language || "de").startsWith("de") ? "de" : "en"),
  seite: "start", daten: null, scan: null, info: {}, gewaehlt: null,
  programm: null, os: null, erledigt: {}, kat: "alltag", nurPassende: false, scannt: false,
};
const t = (k) => T[Z.lang][k];
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const gb = (n) => (n == null ? "?" : (n < 1 ? `${Math.round(n * 1024)} MB` : `${String(Math.round(n * 10) / 10).replace(".", Z.lang === "de" ? "," : ".")} GB`));

const ICON = {
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>',
  ram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="7" width="20" height="9" rx="1.5"/><path d="M6 16v3M10 16v3M14 16v3M18 16v3M6 10v3M10 10v3M14 10v3M18 10v3"/></svg>',
  gpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="6" width="20" height="11" rx="1.5"/><circle cx="9" cy="11.5" r="3"/><circle cx="16.5" cy="11.5" r="2"/><path d="M5 17v3"/></svg>',
  disk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
  os: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M8 21h8M12 17v4"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17v.5"/></svg>',
  pfeil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  zurueck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  lupe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>',
  ordner: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h7l2 2h9v11H3z"/></svg>',
  zahnrad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/></svg>',
  zeiger: '<svg class="zeiger" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" fill="#fff" stroke="#1d2433" stroke-width="1.6" stroke-linejoin="round"/></svg>',
};

// ------------------------------------------------------------------ Hilfen
function hilfe(key) {
  return `<button type="button" class="hilfe" data-glossar="${key}" aria-label="${esc(t("glossar")[key][0])} – ${Z.lang === "de" ? "Erklärung" : "explanation"}">?</button>`;
}
function zeigeGlossar(key) {
  const [titel, text] = t("glossar")[key];
  $("#dialog-titel").textContent = titel;
  $("#dialog-text").textContent = text;
  $("#dialog").showModal();
}
function toast(text) {
  const el = document.createElement("div");
  el.className = "toast"; el.setAttribute("role", "status"); el.textContent = text;
  document.body.append(el);
  setTimeout(() => el.remove(), 1800);
}
function variantName(tag) {
  const i = Z.info[tag];
  return i ? `${i.fam.name} · ${tag.split(":")[1]}` : tag;
}
function ortText(e) {
  if (!e) return "";
  if (e.ort === "gpu" && Z.scan.budget.art === "apple") return t("ort").apple;
  return t("ort")[e.ort];
}
function statusHtml(e) {
  return `<span class="status s${e.stufe}">${esc(t("stufen")[e.stufe])}</span>`;
}

// ------------------------------------------------------------------ Laden
async function ladeDaten() {
  const r = await fetch("/api/daten");
  Z.daten = await r.json();
  $("#fuss-text").textContent = t("fussText")(Z.daten.version, Z.daten.modelle.stand);
}

async function scannen() {
  Z.scannt = true;
  zeichne();
  const start = Date.now();
  let fehler = null;
  try {
    const r = await fetch("/api/scan");
    const d = await r.json();
    if (d.fehler) throw new Error(d.fehler);
    Z.scan = d;
  } catch (e) { fehler = e.message; }
  const rest = 2600 - (Date.now() - start);   // kurze Animation, damit man sieht, was passiert
  if (rest > 0) await new Promise((ok) => setTimeout(ok, rest));
  Z.scannt = false;
  if (fehler) { zeichne(); $("main").insertAdjacentHTML("beforeend", `<div class="hinweis warn" role="alert">${ICON.warn}<div>${esc(t("scanFehler") + fehler)}</div></div>`); return; }
  Z.info = {};
  for (const fam of Z.daten.modelle.familien)
    for (const v of fam.variants) Z.info[v.tag] = { fam, v, e: Z.scan.varianten.find((x) => x.tag === v.tag) };
  Z.gewaehlt = Z.scan.empfehlung.tipp;
  Z.os = Z.scan.hardware.os.family;
  geheZu("pc");
}

// ------------------------------------------------------------------ Navigation
const SEITEN = ["start", "pc", "tipp", "modelle", "install"];
function geheZu(seite) {
  Z.seite = seite;
  zeichne();
  window.scrollTo(0, 0);
  $("main").focus({ preventScroll: true });
  history.replaceState(null, "", "#" + seite);
}

function zeichneSchritte() {
  const nav = $("#schritte");
  nav.innerHTML = SEITEN.map((s, i) => {
    const aktiv = s === Z.seite;
    const erlaubt = i === 0 || Z.scan;
    const fertig = SEITEN.indexOf(Z.seite) > i;
    return (i ? '<span class="schritt-trenner" aria-hidden="true"></span>' : "") +
      `<button type="button" class="schritt${fertig ? " fertig" : ""}" data-seite="${s}" ${aktiv ? 'aria-current="step"' : ""} ${erlaubt ? "" : "disabled"}>
        <span class="nr">${i + 1}</span><span class="txt">${esc(t("s" + (i + 1)))}</span></button>`;
  }).join("");
}

function zeichne() {
  document.documentElement.lang = Z.lang;
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === Z.lang));
  if (Z.daten) $("#fuss-text").textContent = t("fussText")(Z.daten.version, Z.daten.modelle.stand);
  zeichneSchritte();
  const main = $("main");
  const seite = Z.scan ? Z.seite : "start";
  main.innerHTML = ({ start: seiteStart, pc: seitePc, tipp: seiteTipp, modelle: seiteModelle, install: seiteInstall })[seite]();
}

// ------------------------------------------------------------------ Seite 1: Start
function seiteStart() {
  const teile = t("scanTeile");
  return `<section class="start ${Z.scannt ? "scan-laeuft" : ""}">
    <div>
      <h1>${esc(t("startTitel"))}</h1>
      <p class="lead">${esc(t("startLead"))}</p>
      ${Z.scannt
        ? `<p aria-live="polite"><b>${esc(t("scanLaeuft"))}</b></p>
           <ul class="scan-liste">${teile.map((x, i) => `<li style="animation-delay:${i * .4}s" class="scan-punkt">${esc(x)}</li>`).join("")}</ul>`
        : `<button type="button" class="knopf rot gross" id="scan-knopf">${ICON.lupe}${esc(t("startKnopf"))}</button>
           <p class="datenschutz">${ICON.info.replace("<svg", '<svg width="20" height="20"')}${esc(t("datenschutz"))}</p>
           <ol class="ablauf">
             <li><b>1</b>${esc(t("startA1"))}</li><li><b>2</b>${esc(t("startA2"))}</li><li><b>3</b>${esc(t("startA3"))}</li>
           </ol>`}
    </div>
    <svg class="kompass-gross" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="var(--karte)" stroke="currentColor" stroke-width="4"/>
      <circle cx="100" cy="100" r="78" fill="none" stroke="var(--linie)" stroke-width="2"/>
      ${Array.from({ length: 36 }, (_, i) => { const w = i * 10 * Math.PI / 180, l = i % 9 === 0 ? 14 : 6;
        return `<line x1="${100 + 78 * Math.sin(w)}" y1="${100 - 78 * Math.cos(w)}" x2="${100 + (78 - l) * Math.sin(w)}" y2="${100 - (78 - l) * Math.cos(w)}" stroke="currentColor" stroke-width="${i % 9 === 0 ? 3 : 1.5}"/>`; }).join("")}
      <text x="100" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">KI</text>
      <g class="nadel" style="transform: rotate(${Z.scannt ? 0 : 28}deg)">
        <path d="M100 38 L112 100 L88 100 Z" fill="var(--rot)"/>
        <path d="M100 162 L88 100 L112 100 Z" fill="currentColor"/>
        <circle cx="100" cy="100" r="7" fill="var(--papier)" stroke="currentColor" stroke-width="3"/>
      </g>
    </svg>
  </section>`;
}

// ------------------------------------------------------------------ Seite 2: PC
function seitePc() {
  const hw = Z.scan.hardware, b = Z.scan.budget, k = Z.scan.empfehlung.klasse;
  const [kt, kx] = t("klasse")[k];
  const echteGpus = hw.gpus.filter((g) => !g.integrated);
  let gpuWert, gpuDetail;
  if (b.art === "apple") { gpuWert = hw.gpus[0].name; gpuDetail = t("gpuApple"); }
  else if (echteGpus.length) {
    const g = echteGpus.reduce((a, c) => ((c.vram_gb || 0) > (a.vram_gb || 0) ? c : a));
    gpuWert = g.name; gpuDetail = g.vram_gb ? `${gb(g.vram_gb)} ${Z.lang === "de" ? "Grafikspeicher" : "graphics memory"}` : t("vramUnbekannt");
    if (echteGpus.length > 1) gpuDetail += ` · ${echteGpus.length} ${Z.lang === "de" ? "Karten" : "cards"}`;
  } else {
    gpuWert = t("keineGpu"); gpuDetail = hw.gpus.length ? `${hw.gpus[0].name} – ${t("gpuIntegriert")}` : "";
  }
  const teil = (icon, titel, wert, detail, gl) => `<div class="karte teil"><div class="kopfzeile">${ICON[icon]}${esc(titel)}${gl ? hilfe(gl) : ""}</div>
    <div class="wert">${esc(wert)}</div><div class="detail">${esc(detail)}</div></div>`;

  const gesamt = Math.max(b.gesamt, 0.1);
  const balken = b.art === "apple"
    ? `<div class="sb-gpu" style="width:100%">${esc(t("sbApple"))}: ${gb(b.vram)}</div>`
    : (b.vram ? `<div class="sb-gpu" style="width:${(b.vram / gesamt) * 100}%">${gb(b.vram)}</div>` : "") +
      `<div class="sb-ram" style="width:${(b.ram / gesamt) * 100}%">${gb(b.ram)}</div>`;

  const warn = [];
  if (hw.demo) warn.push(["info", t("demoHinweis")]);
  if (hw.cpu.avx2 === false) warn.push(["warn", t("warnAvx")]);
  if (hw.disk_free_gb != null && hw.disk_free_gb < 25) warn.push(["warn", t("warnDisk")(Math.round(hw.disk_free_gb))]);
  if (b.art === "gpu" && b.vendor === "AMD") warn.push(["info", t("warnAmd")]);
  if (b.art === "gpu" && b.vendor === "Intel") warn.push(["info", t("warnIntel")]);
  if (b.art === "cpu") warn.push(["info", t("nurCpu")]);

  return `<h1>${esc(t("pcTitel"))}</h1>
    ${warn.map(([art, txt]) => `<div class="hinweis ${art === "warn" ? "warn" : ""}">${ICON[art]}<div>${esc(txt)}</div></div>`).join("")}
    <div class="karte urteil abstand">
      <div class="urteil-skala" aria-hidden="true">${[1, 2, 3, 4].map((i) => `<span class="${i <= k ? "an" : ""}"></span>`).join("")}</div>
      <div><h2>${esc(kt)}</h2><p class="grau" style="margin:0">${esc(kx)}</p></div>
    </div>
    <div class="raster vier abstand">
      ${teil("os", t("teilOs"), hw.os.name, `${hw.os.version || ""} · ${hw.os.arch || ""}`)}
      ${teil("cpu", t("teilCpu"), hw.cpu.name || "?", t("kerne")(hw.cpu.cores, hw.cpu.threads), "cpu")}
      ${teil("ram", t("teilRam"), gb(hw.ram_gb), "", "ram")}
      ${teil("gpu", t("teilGpu"), gpuWert, gpuDetail, "vram")}
      ${teil("disk", t("teilDisk"), gb(hw.disk_free_gb), hw.disk_path || "")}
    </div>
    <div class="karte abstand">
      <h2>${esc(t("platzTitel"))}</h2>
      <p class="grau">${esc(t("platzText"))}</p>
      <div class="speicherbalken" role="img" aria-label="${esc(`${t("sbGpu")}: ${gb(b.vram)}, ${t("sbRam")}: ${gb(b.ram)}`)}">${balken}</div>
      <div class="legende">
        ${b.art === "apple" ? `<span><i style="background:var(--gruen)"></i>${esc(t("sbApple"))}</span>` :
          `${b.vram ? `<span><i style="background:var(--gruen)"></i>${esc(t("sbGpu"))}</span>` : ""}<span><i style="background:#c9b98f"></i>${esc(t("sbRam"))}</span>`}
      </div>
    </div>
    <div class="weiter">
      <button type="button" class="knopf zweit" id="neu-scannen">${esc(t("neuScannen"))}</button>
      <button type="button" class="knopf rot gross" data-seite="tipp">${esc(t("zurEmpfehlung"))}${ICON.pfeil}</button>
    </div>`;
}

// ------------------------------------------------------------------ Seite 3: Empfehlung
function kennzahlen(tag) {
  const { fam, v, e } = Z.info[tag];
  const breite = Math.min(100, (e.tps / 50) * 100);
  return `<div class="kennzahlen">
    <div class="kennzahl"><div class="k">${esc(t("kzTempo"))}${hilfe("tempo")}</div>
      <div class="v">${statusHtml(e)} <span class="grau klein">${esc(t("tokS")(Math.round(e.tps)))}</span></div>
      <div class="tempo" aria-hidden="true"><div style="width:${breite}%"></div></div></div>
    <div class="kennzahl"><div class="k">${esc(t("kzOrt"))}</div><div class="v">${esc(ortText(e))}</div></div>
    <div class="kennzahl"><div class="k">${esc(t("kzGroesse"))} / ${esc(t("kzSpeicher"))}</div><div class="v">${gb(v.size_gb)} / ${gb(e.bedarf_gb)}</div></div>
    <div class="kennzahl"><div class="k">${esc(t("qualitaet"))}${hilfe("qualitaet")}</div><div class="v">${String(v.quality).replace(".", Z.lang === "de" ? "," : ".")} / 10</div></div>
    <div class="kennzahl"><div class="k">${esc(t("kzHersteller"))} · ${esc(t("kzLizenz"))}</div><div class="v">${esc(fam.maker)} (${esc(t("land")[fam.country] || fam.country)}) · ${esc(fam.license)}</div></div>
  </div>`;
}

function featureTags(fam, v) {
  return (fam.features || []).filter((f) => !(f === "vision" && v && v.no_vision))
    .map((f) => `<span class="etikett blau">${esc(t("feat")[f] || f)}</span>`).join(" ");
}

function miniKarte(tag, titel, text) {
  if (!tag) return "";
  const { fam, v, e } = Z.info[tag];
  return `<div class="karte mini">
    <div class="platz">${esc(titel)}</div>
    <h3>${esc(variantName(tag))}</h3>
    <p class="grau klein" style="margin:0">${esc(text)}</p>
    <div>${statusHtml(e)} <span class="grau klein">${esc(t("tokS")(Math.round(e.tps)))} · ${gb(v.size_gb)}</span></div>
    <div class="leiste"><button type="button" class="knopf klein" data-installieren="${esc(tag)}">${esc(t("installieren"))}</button></div>
  </div>`;
}

function seiteTipp() {
  const emp = Z.scan.empfehlung;
  if (!emp.tipp) {
    return `<h1>${esc(t("tippTitel"))}</h1><div class="hinweis warn">${ICON.warn}<div>${esc(t("keinTipp"))}</div></div>
      <div class="weiter"><button type="button" class="knopf zweit" data-seite="pc">${ICON.zurueck}${esc(t("zurueck"))}</button>
      <button type="button" class="knopf" data-seite="modelle">${esc(t("vergleichen"))}</button></div>`;
  }
  const { fam, v } = Z.info[emp.tipp];
  const L = fam[Z.lang];
  const kats = Object.keys(t("kat"));
  const liste = emp.kategorien[Z.kat] || [];
  return `<h1>${esc(t("tippTitel"))}</h1>
    <div class="karte tipp abstand">
      <div>
        <div class="oben"><span class="etikett rot">${esc(t("empfohlen"))}</span> ${featureTags(fam, v)}</div>
        <h2>${esc(fam.name)} <span class="grau">${esc(emp.tipp.split(":")[1])}</span></h2>
        <p><span class="tag">${esc(emp.tipp)}</span>${hilfe("groesse")}</p>
        <p>${esc(L.summary)}</p>
        <h3>${esc(t("tippWarum"))}</h3>
        <p class="grau">${esc(t("tippWarumText")(L.ideal))}</p>
        <div class="raster zwei">
          <div><b>${esc(t("vorteile"))}</b><ul class="liste-plus">${L.pros.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
          <div><b>${esc(t("nachteile"))}</b><ul class="liste-minus">${L.cons.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
        </div>
        <div class="leiste" style="margin-top:1rem">
          <button type="button" class="knopf rot gross" data-installieren="${esc(emp.tipp)}">${esc(t("installieren"))}${ICON.pfeil}</button>
        </div>
      </div>
      ${kennzahlen(emp.tipp)}
    </div>
    <div class="raster zwei abstand">
      ${miniKarte(emp.schnell, t("altSchnell"), t("altSchnellText"))}
      ${miniKarte(emp.mehr, t("altMehr"), t("altMehrText"))}
    </div>
    <section class="abstand">
      <h2>${esc(t("zweckTitel"))}</h2>
      <div class="reiter" role="tablist">${kats.map((k) => `<button type="button" role="tab" data-kat="${k}" aria-selected="${k === Z.kat}">${esc(t("kat")[k])}</button>`).join("")}</div>
      <div class="raster zwei" role="tabpanel">
        ${liste.length ? liste.map((tag, i) => miniKarte(tag, t("platz")(i + 1), Z.info[tag].fam[Z.lang].ideal)).join("") : `<p class="grau">${esc(t("katLeer"))}</p>`}
      </div>
    </section>
    <div class="weiter">
      <button type="button" class="knopf zweit" data-seite="pc">${ICON.zurueck}${esc(t("zurueck"))}</button>
      <button type="button" class="knopf" data-seite="modelle">${esc(t("vergleichen"))}${ICON.pfeil}</button>
    </div>`;
}

// ------------------------------------------------------------------ Seite 4: Modelle
function seiteModelle() {
  const fams = Z.daten.modelle.familien.filter((f) =>
    Z.kat === "alle" || (f.use[Z.kat] || 0) >= 0.85);
  const karten = fams.map((fam) => {
    const L = fam[Z.lang];
    const reihen = fam.variants.map((v) => {
      const e = Z.info[v.tag].e;
      if (Z.nurPassende && e.stufe < 3) return "";
      const gew = Z.gewaehlt === v.tag;
      return `<tr class="${e.stufe === 0 ? "aus" : ""}">
        <td><b>${esc(v.tag.split(":")[1])}</b><br><code>${esc(v.tag)}</code></td>
        <td class="r">${gb(v.size_gb)}</td>
        <td>${statusHtml(e)}<div class="grau klein">${e.stufe ? esc(ortText(e)) : ""}</div></td>
        <td class="r grau klein">${e.stufe ? esc(t("tokS")(Math.round(e.tps))) : "–"}</td>
        <td class="r">${e.stufe ? `<button type="button" class="knopf klein ${gew ? "" : "zweit"}" data-installieren="${esc(v.tag)}">${esc(gew ? t("gewaehlt") : t("waehlen"))}</button>` : ""}</td>
      </tr>`;
    }).join("");
    if (!reihen.trim()) return "";
    return `<article class="karte familie">
      <div>
        <h2>${esc(fam.name)}</h2>
        <div class="meta"><span class="etikett">${esc(fam.maker)} · ${esc(t("land")[fam.country] || fam.country)}</span>
          <span class="etikett">${esc(fam.license)}</span><span class="etikett">${fam.year}</span> ${featureTags(fam)}</div>
        <p>${esc(L.summary)}</p>
        <b>${esc(t("staerken"))}</b><ul class="liste-plus">${L.pros.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        <b>${esc(t("schwaechen"))}</b><ul class="liste-minus">${L.cons.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        <p class="grau klein"><b>${esc(t("idealFuer"))}:</b> ${esc(L.ideal)}</p>
      </div>
      <div>
        <table class="vtabelle">
          <thead><tr><th>${esc(t("thVariante"))}${hilfe("groesse")}</th><th class="r">${esc(t("thDownload"))}</th><th>${esc(t("thBeiDir"))}</th><th class="r">${esc(t("thTempo"))}</th><th></th></tr></thead>
          <tbody>${reihen}</tbody>
        </table>
      </div>
    </article>`;
  }).join("");
  const kats = ["alle", ...Object.keys(t("kat"))];
  return `<h1>${esc(t("modelleTitel"))}</h1>
    <p class="grau">${esc(t("modelleLead"))}</p>
    <div class="filter">
      <div class="reiter" role="tablist" style="margin:0">${kats.map((k) => `<button type="button" role="tab" data-kat="${k}" aria-selected="${k === Z.kat}">${esc(k === "alle" ? t("alle") : t("kat")[k])}</button>`).join("")}</div>
      <label class="schalter"><input type="checkbox" id="nur-passende" ${Z.nurPassende ? "checked" : ""}>${esc(t("nurPassende"))}</label>
    </div>
    ${karten}
    <p class="grau klein abstand">${esc(Z.daten.modelle["hinweis_" + Z.lang])}</p>
    <div class="weiter">
      <button type="button" class="knopf zweit" data-seite="tipp">${ICON.zurueck}${esc(t("zurueck"))}</button>
      <button type="button" class="knopf rot" data-seite="install">${esc(t("s5"))}${ICON.pfeil}</button>
    </div>`;
}

// ------------------------------------------------------------------ Seite 5: Installieren
function programmPasst(p) {
  const hw = Z.scan.hardware;
  if (!p.os.includes(Z.os)) return false;
  if (Z.os === "macos" && hw.os.family === "macos" && hw.os.arch !== "arm64" && !p.mac_intel) return false;
  return true;
}

function standardProgramm() {
  const b = Z.scan.budget;
  const progs = Z.daten.anleitungen.programme.filter(programmPasst);
  if (b.art === "gpu" && (b.vendor === "AMD" || b.vendor === "Intel")) return progs.find((p) => p.id === "lmstudio")?.id || progs[0].id;
  return progs[0]?.id;
}

function ersetze(text, tag) {
  const { v } = Z.info[tag];
  return text.replaceAll("{tag}", tag).replaceAll("{search}", v.search).replaceAll("{size}", gb(v.size_gb));
}

function bildHtml(s, tag, prog) {
  const L = s[Z.lang];
  const app = esc(s.app || prog.name);
  const sl = (aktiv) => `<div class="seitenleiste">
      <b class="${aktiv === "chat" ? "ziel-icon" : ""}">${ICON.chat}</b>
      <b class="${aktiv === "lupe" ? "ziel-icon" : ""}">${ICON.lupe}</b>
      <b>${ICON.ordner}</b><b>${ICON.zahnrad}</b></div>`;
  const rahmen = (titel, inhalt, extra = "") => `<div class="bild ${extra}" aria-hidden="true">
      <div class="titelleiste"><i></i><i></i><i></i><span>${titel}</span></div>${inhalt}</div>
      <div class="bildunterschrift">${esc(t("schematisch"))}</div>`;
  switch (s.bild) {
    case "browser":
      return `<div class="bild" aria-hidden="true"><div class="titelleiste"><i></i><i></i><i></i><span class="adresse">https://${esc(s.url)}</span></div>
        <div class="flaeche"><div class="zeile" style="width:40%;height:.9rem"></div><div class="zeile" style="width:75%"></div><div class="zeile" style="width:60%"></div>
        <p style="margin-top:1rem"><span class="ziel">${esc(s.knopf[Z.lang])}</span></p>${ICON.zeiger.replace('class="zeiger"', 'class="zeiger" style="left:120px;top:118px"')}</div></div>
        <div class="bildunterschrift">${esc(t("schematisch"))}</div>`;
    case "installer":
      return rahmen(esc(s.datei), `<div class="flaeche"><b>${esc(prog.name)}</b><div class="fortschrittsbalken"><div></div></div>
        <div class="zeile" style="width:70%"></div><p style="text-align:right;margin-top:1.2rem"><span class="ziel">${Z.lang === "de" ? "Weiter / Install" : "Next / Install"}</span></p></div>`);
    case "terminal": {
      const befehl = ersetze(s.befehl, tag);
      return rahmen(Z.lang === "de" ? "Terminal" : "Terminal", `<div class="flaeche"><span class="prompt">${Z.os === "windows" ? "PS C:\\&gt;" : "$"}</span> ${esc(befehl.length > 70 ? befehl.slice(0, 68) + " …" : befehl)}<br><br><span style="opacity:.6">▌</span></div>`, "dunkel");
    }
    case "app-suche":
      return rahmen(app, `<div class="app">${sl("lupe")}<div class="flaeche"><div class="suchfeld">${ICON.lupe.replace("<svg", '<svg width="14" height="14" style="vertical-align:-2px"')} ${esc(ersetze(s.suche, tag))}</div>
        <div class="ergebnis"><span>${esc(ersetze("{search}", tag))}</span><span class="grau">${gb(Z.info[tag].v.size_gb)}</span></div><div class="zeile" style="width:80%;margin-top:.8rem"></div></div></div>`);
    case "app-download":
      return rahmen(app, `<div class="app">${sl("lupe")}<div class="flaeche"><div class="ergebnis"><span><b>${esc(ersetze("{search}", tag))}</b><br><span class="grau">Q4_K_M · ${gb(Z.info[tag].v.size_gb)}</span></span>
        <span class="ziel" style="background:var(--gruen)">Download</span></div><div class="fortschrittsbalken"><div></div></div></div></div>`);
    case "app-chat":
      return rahmen(app, `<div class="app">${sl("chat")}<div class="flaeche"><span class="modellwahl">${esc(prog.id === "ollama" || prog.id === "openwebui" ? tag : ersetze("{search}", tag))} ▾</span>
        <div class="blase ich">${Z.lang === "de" ? "Hallo! Was kannst du?" : "Hi! What can you do?"}</div><div class="blase">${Z.lang === "de" ? "Hallo! Ich kann Fragen beantworten, Texte schreiben …" : "Hi! I can answer questions, write texts …"}</div></div></div>`);
    default:
      return `<div class="hinweis">${ICON.info}<div>${esc(ersetze(L.text, tag))}</div></div>`;
  }
}

function seiteInstall() {
  const tag = Z.gewaehlt || Z.scan.empfehlung.tipp;
  if (!tag) return seiteTipp();
  if (!Z.programm || !programmPasst(Z.daten.anleitungen.programme.find((p) => p.id === Z.programm))) Z.programm = standardProgramm();
  const { fam, v, e } = Z.info[tag];
  const progs = Z.daten.anleitungen.programme;
  const prog = progs.find((p) => p.id === Z.programm);
  const schritte = prog.schritte.filter((s) => (!s.nur || s.nur === Z.os) && s.nicht !== Z.os);
  const key = `${prog.id}|${Z.os}|${tag}`;
  const erledigt = Z.erledigt[key] || {};
  const anzahl = schritte.filter((_, i) => erledigt[i]).length;
  const empf = standardProgramm();

  const programmKarten = progs.map((p) => {
    const ok = programmPasst(p);
    const label = p.id === empf ? `<span class="etikett rot">${esc(t("empfohlen"))}</span>` :
      p.level >= 3 ? `<span class="etikett">${esc(t("fortgeschritten"))}</span>` : "";
    return `<button type="button" class="programm" data-programm="${p.id}" aria-pressed="${p.id === prog.id}" ${ok ? "" : "disabled"}>
      <span class="pn">${esc(p.name)}</span>${label}<span class="pk">${esc(ok ? p[Z.lang].kurz : t("nichtFuerMac"))}</span></button>`;
  }).join("");

  const osKnoepfe = [["windows", "Windows"], ["macos", "macOS"], ["linux", "Linux"]]
    .map(([id, n]) => `<button type="button" role="tab" data-os="${id}" aria-selected="${id === Z.os}">${n}</button>`).join("");

  const liste = schritte.map((s, i) => {
    const L = s[Z.lang];
    const befehl = s.befehl ? ersetze(s.befehl, tag) : null;
    return `<li class="${erledigt[i] ? "erledigt" : ""}">
      <div class="snr" aria-hidden="true">${erledigt[i] ? "✓" : i + 1}</div>
      <div class="schritt-inhalt">
        <div>
          <h3>${esc(ersetze(L.titel, tag))}</h3>
          <p>${esc(ersetze(L.text, tag))}</p>
          ${befehl ? `<div class="befehl"><code>${esc(befehl)}</code><button type="button" data-kopieren="${esc(befehl)}">${esc(t("kopieren"))}</button></div>` : ""}
          ${s.bild === "browser" ? `<p><a href="https://${esc(s.url)}" target="_blank" rel="noopener">https://${esc(s.url)}</a></p>` : ""}
          <label class="erledigt-knopf"><input type="checkbox" data-erledigt="${i}" ${erledigt[i] ? "checked" : ""}>${esc(t("erledigt"))}</label>
        </div>
        <div>${s.bild === "hinweis" ? "" : bildHtml(s, tag, prog)}</div>
      </div>
    </li>`;
  }).join("");

  return `<h1>${esc(t("installTitel"))}</h1>
    <div class="karte gewaehlt">
      <div><div class="grau klein">${esc(t("deinModell"))}</div><h2 style="margin:0">${esc(variantName(tag))}</h2>
        <div class="grau klein">${statusHtml(e)} · ${gb(v.size_gb)} · <code>${esc(tag)}</code></div></div>
      <button type="button" class="knopf zweit klein" data-seite="modelle">${esc(t("modellWechseln"))}</button>
    </div>
    <section class="abstand">
      <h2>${esc(t("programmTitel"))}</h2>
      <p class="grau">${esc(t("programmLead"))}</p>
      <div class="programme">${programmKarten}</div>
      <div class="raster zwei">
        <div><b>${esc(t("vorteile"))}</b><ul class="liste-plus">${prog[Z.lang].pros.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div><b>${esc(t("nachteile"))}</b><ul class="liste-minus">${prog[Z.lang].cons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
      </div>
    </section>
    <section class="abstand">
      <h2>${esc(t("systemTitel"))}</h2>
      <div class="reiter" role="tablist">${osKnoepfe}</div>
    </section>
    <section class="abstand">
      <h2>${esc(t("anleitungTitel")(prog.name))}</h2>
      <div class="fortschritt"><div class="balken" role="progressbar" aria-valuemin="0" aria-valuemax="${schritte.length}" aria-valuenow="${anzahl}"><div style="width:${(anzahl / schritte.length) * 100}%"></div></div>
        <span class="grau klein">${esc(t("fortschritt")(anzahl, schritte.length))}</span></div>
      <ol class="anleitung">${liste}</ol>
      ${anzahl === schritte.length ? `<div class="karte geschafft abstand"><h2>${esc(t("geschafftTitel"))}</h2><p>${esc(t("geschafftText"))}</p>
        <div class="beispiele">${t("beispiele").map((b) => `<div>„${esc(b)}“</div>`).join("")}</div></div>` : ""}
    </section>
    <div class="weiter">
      <button type="button" class="knopf zweit" data-seite="modelle">${ICON.zurueck}${esc(t("zurueck"))}</button>
    </div>`;
}

// ------------------------------------------------------------------ Ereignisse
document.addEventListener("click", async (ev) => {
  const el = ev.target.closest("button, [data-seite]");
  if (!el) return;
  const d = el.dataset;
  if (el.id === "scan-knopf" || el.id === "neu-scannen") return scannen();
  if (d.lang) { Z.lang = d.lang; localStorage.setItem("kk-lang", d.lang); return zeichne(); }
  if (d.glossar) return zeigeGlossar(d.glossar);
  if (d.seite) {
    if (Z.seite === "tipp" && d.seite === "modelle") Z.kat = "alle";
    if (d.seite === "tipp" && !Object.keys(t("kat")).includes(Z.kat)) Z.kat = "alltag";
    return geheZu(d.seite);
  }
  if (d.installieren) { Z.gewaehlt = d.installieren; return geheZu("install"); }
  if (d.kat) { Z.kat = d.kat; return zeichne(); }
  if (d.programm) { Z.programm = d.programm; return zeichne(); }
  if (d.os) { Z.os = d.os; return zeichne(); }
  if (d.kopieren !== undefined) {
    try { await navigator.clipboard.writeText(d.kopieren); }
    catch { const ta = document.createElement("textarea"); ta.value = d.kopieren; document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    el.textContent = t("kopiert"); setTimeout(() => { el.textContent = t("kopieren"); }, 1500);
    return;
  }
  if (el.id === "beenden") {
    try { await fetch("/api/beenden", { method: "POST" }); } catch { /* Server schon weg */ }
    document.body.innerHTML = `<main style="padding:4rem;text-align:center"><h1>${esc(t("beendet"))}</h1></main>`;
  }
});

document.addEventListener("change", (ev) => {
  const el = ev.target;
  if (el.id === "nur-passende") { Z.nurPassende = el.checked; return zeichne(); }
  if (el.dataset.erledigt !== undefined) {
    const key = `${Z.programm}|${Z.os}|${Z.gewaehlt}`;
    Z.erledigt[key] = { ...(Z.erledigt[key] || {}), [el.dataset.erledigt]: el.checked };
    const y = window.scrollY;
    zeichne();
    window.scrollTo(0, y);
  }
});

// ------------------------------------------------------------------ Start
(async () => {
  await ladeDaten();
  zeichne();
  // Für Screenshots/Anleitung: ?auto=1&seite=tipp&programm=ollama&os=linux
  const q = new URLSearchParams(location.search);
  if (q.get("auto")) {
    await scannen();
    if (q.get("programm")) Z.programm = q.get("programm");
    if (q.get("os")) Z.os = q.get("os");
    Z.kat = q.get("kat") || (q.get("seite") === "modelle" ? "alle" : Z.kat);
    if (q.get("erledigt")) {
      const n = parseInt(q.get("erledigt"), 10);
      Z.erledigt[`${Z.programm || standardProgramm()}|${Z.os}|${Z.gewaehlt}`] = Object.fromEntries(Array.from({ length: n }, (_, i) => [i, true]));
    }
    if (q.get("seite")) geheZu(q.get("seite"));
  }
})();
