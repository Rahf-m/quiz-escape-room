# Quiz-Escape-Room – Rätsel dich mit Allgemeinwissen frei!

Ein digitaler Escape-Room im Browser für alle Altersstufen. Die Spielerinnen und
Spieler stecken in einer einfachen Geschichte (z. B. „Eingesperrt im Museum“)
fest. Jede Tür öffnet sich erst, wenn man eine Allgemeinwissensfrage richtig
beantwortet. Bei falschen Antworten gibt es einen Hinweis.

Projekt der KI-AG (Jahrgangsstufe 12, 2 Personen).

## Wo steckt die KI drin?

- Das Spiel wird mit Claude per **Vibecoding** programmiert.
- Claude schlägt Fragen, Antwortmöglichkeiten und Hinweise vor.
- **Jede Frage wird von uns selbst nachgeprüft**, bevor sie ins Spiel kommt –
  KI kann sich bei Fakten irren.

## Mini-Version (Ziel zuerst)

- [ ] Kurze Geschichte und Ablauf festgelegt (Start, 3 Räume, Ausgang)
- [ ] 6 geprüfte Fragen (je 2 pro Raum), eingetragen in [fragen.md](fragen.md)
- [ ] Raum 1 programmiert und getestet
- [ ] Raum 2 programmiert und getestet
- [ ] Raum 3 programmiert und getestet
- [ ] Endbildschirm „Geschafft!“
- [ ] Testrunde mit Mitschülerinnen und Mitschülern aus verschiedenen Jahrgängen

## Woran merken wir, dass es geklappt hat?

Mitschülerinnen und Mitschüler aus verschiedenen Jahrgängen spielen den
Escape-Room ohne Erklärung durch, kommen ans Ende und finden die Fragen weder
zu leicht noch zu schwer.

## Ordnerstruktur

```
quiz-escape-room/
├── README.md     – dieses Dokument
├── fragen.md     – Fragenliste mit Prüf-Vermerk
└── spiel/        – hier kommt der Code des Spiels hin (HTML/CSS/JavaScript)
```

## Spiel starten

Sobald es eine `spiel/index.html` gibt: Datei im Browser öffnen (Doppelklick).

## Offene Fragen an die AG-Leitung

- Passt eine Web-App im Browser (HTML/JavaScript) als Plattform?
- Dürfen wir das Spiel z. B. an einem Projekttag für andere Klassen anbieten?
