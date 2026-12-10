// ============================================================
//  FRAGEN FÜR DAS SPIEL
// ============================================================
//  Hier stehen alle Räume und ihre Fragen. Zum Ändern einfach
//  den Text zwischen den Anführungszeichen austauschen.
//
//  WICHTIG: Die Fragen unten sind BEISPIELE von Claude und noch
//  NICHT von euch geprüft. Erst wenn ihr eine Frage selbst
//  nachgeprüft und in fragen.md eingetragen habt, setzt ihr
//  "geprueft" auf true – dann verschwindet im Spiel der Vermerk
//  "Beispielfrage – noch nicht geprüft".
// ============================================================

// ---------- Einstellungen ----------

// So viele Minuten hat man für das ganze Spiel.
const ZEIT_IN_MINUTEN = 5;

// Das Wort für den Notausgang. Für jede richtige Antwort gibt es
// der Reihe nach einen Buchstaben davon. Das Wort muss also genau
// so viele Buchstaben haben, wie es Fragen gibt (im Moment: 6).
const LOESUNGSWORT = "SPHINX";

// ---------- Räume und Fragen ----------

const RAEUME = [
  {
    name: "Raum 1: Die Eingangshalle",
    text:
      "Du stehst in der dunklen Eingangshalle. Die große Tür zum " +
      "Ausstellungsraum ist mit einem Zahlenschloss gesichert. Daneben " +
      "leuchtet ein Bildschirm: „Beantworte zwei Fragen, dann öffnet sich die Tür.“",
    fragen: [
      {
        frage: "Wer hat das berühmte Gemälde „Mona Lisa“ gemalt?",
        richtig: "Leonardo da Vinci",
        falsch: ["Michelangelo", "Vincent van Gogh", "Pablo Picasso"],
        hinweis: "Er war nicht nur Maler, sondern auch Erfinder und zeichnete Pläne für Flugmaschinen.",
        geprueft: false,
      },
      {
        frage: "Wie viele Beine hat eine Spinne?",
        richtig: "8",
        falsch: ["6", "10", "4"],
        hinweis: "Insekten haben 6 Beine – aber Spinnen sind keine Insekten.",
        geprueft: false,
      },
    ],
  },
  {
    name: "Raum 2: Die Ägypten-Abteilung",
    text:
      "Hinter der Tür liegt ein Saal voller Steinfiguren und Sarkophage. " +
      "Plötzlich fällt hinter dir ein Gitter herunter! An der Wand gegenüber " +
      "leuchten Hieroglyphen – und darunter zwei Fragen.",
    fragen: [
      {
        frage: "In welchem Land stehen die Pyramiden von Gizeh?",
        richtig: "Ägypten",
        falsch: ["Mexiko", "Griechenland", "Marokko"],
        hinweis: "In diesem Land steht auch die berühmte Sphinx.",
        geprueft: false,
      },
      {
        frage: "Welcher Fluss fließt durch Ägypten?",
        richtig: "Nil",
        falsch: ["Amazonas", "Donau", "Mississippi"],
        hinweis: "Er zählt zu den längsten Flüssen der Welt und mündet ins Mittelmeer.",
        geprueft: false,
      },
    ],
  },
  {
    name: "Raum 3: Die Sternwarte",
    text:
      "Eine Wendeltreppe führt dich hinauf in die Sternwarte unter der " +
      "Museumskuppel. Durch das Fenster siehst du schon die Straße – hier ist " +
      "der Notausgang! Doch das Schloss reagiert nur auf zwei richtige Antworten.",
    fragen: [
      {
        frage: "Welcher ist der größte Planet unseres Sonnensystems?",
        richtig: "Jupiter",
        falsch: ["Saturn", "Neptun", "Erde"],
        hinweis: "Er ist nach dem obersten Gott der Römer benannt.",
        geprueft: false,
      },
      {
        frage: "Welcher Planet ist der Sonne am nächsten?",
        richtig: "Merkur",
        falsch: ["Venus", "Mars", "Erde"],
        hinweis: "Er ist auch der kleinste Planet unseres Sonnensystems.",
        geprueft: false,
      },
    ],
  },
];
