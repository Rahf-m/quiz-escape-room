// ============================================================
//  SPIEL-ABLAUF
// ============================================================
//  Die Fragen, die Spielzeit und das Lösungswort stehen in
//  fragen.js. Diese Datei kümmert sich nur darum, was auf dem
//  Bildschirm passiert.
//
//  Spielregel: Für jede Antwort gibt es einen Buchstaben –
//  bei einer richtigen Antwort den echten, bei einer falschen
//  einen falschen. Im Spiel sieht man nicht, ob die Antwort
//  richtig war. Erst am Notausgang zeigt die Tür, welche
//  Buchstaben nicht stimmen, und man muss zurück zu diesen Fragen.
// ============================================================

// Wo im Spiel sind wir gerade?
let raumNummer = 0;     // 0 = erster Raum
let frageNummer = 0;    // 0 = erste Frage im Raum
let korrektur = false;  // true = man ist vom Notausgang aus zu einer Frage zurückgegangen
let offeneStellen = []; // Stellen im Wort (0, 1, 2, …), die am Notausgang falsch waren

// Timer
let endZeitpunkt = 0;    // Uhrzeit (in Millisekunden), zu der die Zeit abläuft
let timerIntervall = null;

// Kurzform, um Elemente aus index.html zu holen
const el = (id) => document.getElementById(id);

// Prüfen, ob das Lösungswort zur Anzahl der Fragen passt
const ANZAHL_FRAGEN = RAEUME.reduce((summe, raum) => summe + raum.fragen.length, 0);
if (LOESUNGSWORT.length !== ANZAHL_FRAGEN) {
  console.warn(
    `Achtung: Das Lösungswort „${LOESUNGSWORT}“ hat ${LOESUNGSWORT.length} Buchstaben, ` +
    `es gibt aber ${ANZAHL_FRAGEN} Fragen. Bitte in fragen.js anpassen!`
  );
}

// Texte, die von den Einstellungen abhängen, gleich beim Laden eintragen
el("start-minuten").textContent = ZEIT_IN_MINUTEN;
el("wort-laenge").textContent = LOESUNGSWORT.length;

// Zeigt genau einen Bildschirm an und versteckt alle anderen
function zeigeBildschirm(id) {
  document.querySelectorAll(".bildschirm").forEach((b) => b.classList.add("versteckt"));
  el(id).classList.remove("versteckt");
}

// Mischt eine Liste, damit die richtige Antwort nicht immer an derselben Stelle steht
function mischen(liste) {
  const kopie = [...liste];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

// ---------- Buchstaben ----------

// Die wievielte Frage im ganzen Spiel ist das? (0 = erste)
// Danach richtet sich, welcher Buchstabe des Lösungsworts dazugehört.
function frageImGanzenSpiel() {
  let zahl = 0;
  for (let r = 0; r < raumNummer; r++) {
    zahl += RAEUME[r].fragen.length;
  }
  return zahl + frageNummer;
}

// Umgekehrt: Zu welchem Raum und welcher Frage gehört Stelle Nr. "stelle" im Wort?
function stelleZuFrage(stelle) {
  for (let r = 0; r < RAEUME.length; r++) {
    if (stelle < RAEUME[r].fragen.length) {
      return { raum: r, frage: stelle };
    }
    stelle -= RAEUME[r].fragen.length;
  }
  return null;
}

// Ein zufälliger Buchstabe, der NICHT der richtige ist
function falscherBuchstabe(richtig) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".replace(richtig.toUpperCase(), "");
  return alphabet[Math.floor(Math.random() * alphabet.length)];
}

// ---------- Timer ----------

// Macht aus Sekunden eine Anzeige wie "4:07"
function alsUhrzeit(sekunden) {
  const min = Math.floor(sekunden / 60);
  const sek = sekunden % 60;
  return `${min}:${String(sek).padStart(2, "0")}`;
}

// Wie viele Sekunden sind noch übrig?
function restSekunden() {
  return Math.max(0, Math.ceil((endZeitpunkt - Date.now()) / 1000));
}

function starteTimer() {
  stoppeTimer();
  endZeitpunkt = Date.now() + ZEIT_IN_MINUTEN * 60 * 1000;
  el("timer").classList.remove("versteckt", "knapp");
  aktualisiereTimer();
  timerIntervall = setInterval(aktualisiereTimer, 250);
}

function stoppeTimer() {
  clearInterval(timerIntervall);
  timerIntervall = null;
}

// Wird mehrmals pro Sekunde aufgerufen
function aktualisiereTimer() {
  const rest = restSekunden();
  el("timer-zeit").textContent = alsUhrzeit(rest);
  el("timer").classList.toggle("knapp", rest <= 60);  // letzte Minute: rot

  if (rest === 0) {
    stoppeTimer();
    el("timer").classList.add("versteckt");
    zeigeBildschirm("zeit-um");
  }
}

// ---------- Spielablauf ----------

function starteSpiel() {
  raumNummer = 0;
  korrektur = false;
  offeneStellen = [];
  el("wort-eingabe").value = "";
  starteTimer();
  starteRaum();
}

// Startet einen Raum von vorne
function starteRaum() {
  frageNummer = 0;
  const raum = RAEUME[raumNummer];
  el("fortschritt").textContent = `Raum ${raumNummer + 1} von ${RAEUME.length}`;
  el("fortschritt").classList.remove("korrektur");
  el("raum-name").textContent = raum.name;
  el("raum-text").textContent = raum.text;
  zeigeBildschirm("raum");
  zeigeFrage();
}

// Zeigt die aktuelle Frage mit gemischten Antworten an
function zeigeFrage() {
  const raum = RAEUME[raumNummer];
  const f = raum.fragen[frageNummer];

  el("frage-nummer").textContent = korrektur
    ? `Buchstabe ${frageImGanzenSpiel() + 1} – zweiter Versuch`
    : `Frage ${frageNummer + 1} von ${raum.fragen.length}`;
  el("nicht-geprueft").classList.toggle("versteckt", f.geprueft);
  el("frage").textContent = f.frage;
  el("buchstabe-box").classList.add("versteckt");
  el("weiter-knopf").classList.add("versteckt");

  // Beim zweiten Versuch gibt es den Hinweis gleich dazu
  if (korrektur) {
    el("rueckmeldung").textContent = "Tipp: " + f.hinweis;
    el("rueckmeldung").className = "rueckmeldung hinweis";
  } else {
    el("rueckmeldung").textContent = "";
    el("rueckmeldung").className = "rueckmeldung";
  }

  const antwortenBox = el("antworten");
  antwortenBox.innerHTML = "";
  mischen([f.richtig, ...f.falsch]).forEach((text) => {
    const knopf = document.createElement("button");
    knopf.className = "antwort";
    knopf.textContent = text;
    knopf.addEventListener("click", () => waehleAntwort(knopf, text === f.richtig));
    antwortenBox.appendChild(knopf);
  });
}

// Wird aufgerufen, wenn eine Antwort angeklickt wurde.
// Es gibt nur EINEN Versuch – und man sieht nicht, ob er richtig war.
function waehleAntwort(knopf, istRichtig) {
  document.querySelectorAll(".antwort").forEach((k) => (k.disabled = true));
  knopf.classList.add("gewaehlt");
  el("rueckmeldung").textContent = "";
  el("rueckmeldung").className = "rueckmeldung";

  const echterBuchstabe = LOESUNGSWORT[frageImGanzenSpiel()] || "?";
  const buchstabe = istRichtig ? echterBuchstabe : falscherBuchstabe(echterBuchstabe);
  el("buchstabe").textContent = buchstabe.toUpperCase();
  el("buchstabe-box").classList.remove("versteckt");

  el("weiter-knopf").textContent = korrektur ? "Zurück zum Notausgang" : "Weiter";
  el("weiter-knopf").classList.remove("versteckt");
  el("weiter-knopf").focus();
}

// "Weiter" nach einer Antwort
function naechsteFrage() {
  // Beim zweiten Versuch geht es direkt zurück zum Notausgang
  if (korrektur) {
    korrektur = false;
    el("wort-rueckmeldung").textContent = offeneStellen.length
      ? "Neuen Buchstaben notiert? Diese Fragen musst du auch noch einmal beantworten:"
      : "Trage deine neuen Buchstaben ein und probier die Tür nochmal!";
    el("wort-rueckmeldung").className = "rueckmeldung hinweis";
    zeigeNotausgang();
    return;
  }

  frageNummer++;
  if (frageNummer < RAEUME[raumNummer].fragen.length) {
    zeigeFrage();
  } else {
    // Alle Fragen im Raum beantwortet – die Tür geht auf
    el("tuer-text").textContent = `Du hast alle Fragen in „${RAEUME[raumNummer].name}“ beantwortet.`;
    zeigeBildschirm("tuer-offen");
  }
}

// Nach der offenen Tür: nächster Raum oder Notausgang
function naechsterRaum() {
  raumNummer++;
  if (raumNummer < RAEUME.length) {
    starteRaum();
  } else {
    el("wort-rueckmeldung").textContent = "";
    zeigeNotausgang();
  }
}

// ---------- Notausgang ----------

function zeigeNotausgang() {
  zeigeKorrekturListe();
  zeigeBildschirm("notausgang");
  el("wort-eingabe").focus();
}

// Zeigt für jede falsche Stelle einen Knopf "Zurück zu …"
function zeigeKorrekturListe() {
  const liste = el("korrektur-liste");
  liste.innerHTML = "";

  offeneStellen.forEach((stelle) => {
    const ziel = stelleZuFrage(stelle);
    const knopf = document.createElement("button");
    knopf.className = "korrektur-knopf";
    knopf.textContent =
      `↩ Buchstabe ${stelle + 1}: zurück zu Raum ${ziel.raum + 1}, Frage ${ziel.frage + 1}`;
    knopf.addEventListener("click", () => geheZurueck(stelle));
    liste.appendChild(knopf);
  });
}

// Geht vom Notausgang zurück zu der Frage, die zu dieser Stelle gehört
function geheZurueck(stelle) {
  const ziel = stelleZuFrage(stelle);
  raumNummer = ziel.raum;
  frageNummer = ziel.frage;
  korrektur = true;
  offeneStellen = offeneStellen.filter((s) => s !== stelle);

  el("fortschritt").textContent = "Zurück für einen zweiten Versuch";
  el("fortschritt").classList.add("korrektur");
  el("raum-name").textContent = RAEUME[raumNummer].name;
  el("raum-text").textContent =
    "Du rennst zurück. Diese Frage hast du wohl falsch beantwortet – " +
    "der Buchstabe, den du hier bekommen hast, stimmt nicht.";
  zeigeBildschirm("raum");
  zeigeFrage();
}

// Eingegebenes Wort prüfen
function pruefeWort(ereignis) {
  ereignis.preventDefault();  // Seite nicht neu laden
  const eingabe = el("wort-eingabe").value.trim().toUpperCase();
  const loesung = LOESUNGSWORT.toUpperCase();
  const rueckmeldung = el("wort-rueckmeldung");

  if (eingabe === loesung) {
    const gebraucht = ZEIT_IN_MINUTEN * 60 - restSekunden();
    stoppeTimer();
    el("timer").classList.add("versteckt");
    el("end-zeit").textContent = `Deine Zeit: ${alsUhrzeit(gebraucht)} Minuten`;
    zeigeBildschirm("ende");
    return;
  }

  wackeln();

  if (eingabe.length !== loesung.length) {
    // Falsche Länge: keine Auskunft über einzelne Stellen
    rueckmeldung.textContent = `Das Wort muss genau ${loesung.length} Buchstaben haben.`;
    rueckmeldung.className = "rueckmeldung fehler";
    offeneStellen = [];
  } else {
    // Welche Stellen stimmen nicht?
    offeneStellen = [];
    for (let i = 0; i < loesung.length; i++) {
      if (eingabe[i] !== loesung[i]) offeneStellen.push(i);
    }
    const nummern = offeneStellen.map((s) => s + 1);
    rueckmeldung.textContent =
      nummern.length === 1
        ? `Die Tür bleibt zu! Buchstabe ${nummern[0]} stimmt nicht.`
        : `Die Tür bleibt zu! Die Buchstaben ${nummern.slice(0, -1).join(", ")} und ${nummern.at(-1)} stimmen nicht.`;
    rueckmeldung.className = "rueckmeldung fehler";
  }
  zeigeKorrekturListe();
}

// Eingabefeld kurz wackeln lassen
function wackeln() {
  const feld = el("wort-eingabe");
  feld.classList.remove("wackeln");
  void feld.offsetWidth;  // Trick, damit die Animation neu startet
  feld.classList.add("wackeln");
  feld.select();
}

// ---------- Knöpfe mit ihren Aufgaben verbinden ----------

el("start-knopf").addEventListener("click", starteSpiel);
el("weiter-knopf").addEventListener("click", naechsteFrage);
el("naechster-raum-knopf").addEventListener("click", naechsterRaum);
el("wort-formular").addEventListener("submit", pruefeWort);
el("neustart-knopf").addEventListener("click", () => zeigeBildschirm("start"));
el("nochmal-knopf").addEventListener("click", () => zeigeBildschirm("start"));
