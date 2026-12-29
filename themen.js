/* Lerncoach – Inhaltsverzeichnis
   Neue Lernthemen hier eintragen. Jede Lernseite liegt als eigene Datei im Ordner „themen/“.
   kind: lorenz | elsa · fach: Schlüssel aus „faecher“ · datum: Test/Schularbeit (JJJJ-MM-TT) */
window.LERNCOACH = {
  stand: "2026-12-28",
  kinder: [
    { id: "lorenz", name: "Lorenz", farbe: "#0e4a6e", faecher: ["geografie", "physik", "mathematik", "englisch", "italienisch", "deutsch"] },
    { id: "elsa",   name: "Elsa",   farbe: "#9a2f5a", faecher: ["mathematik", "englisch", "franzoesisch", "deutsch", "geografie", "geschichte"] }
  ],
  faecher: {
    geografie:    { name: "Geografie",    kurz: "GW" },
    geschichte:   { name: "Geschichte",   kurz: "GS" },
    physik:       { name: "Physik",       kurz: "Ph" },
    mathematik:   { name: "Mathematik",   kurz: "M"  },
    englisch:     { name: "Englisch",     kurz: "E"  },
    italienisch:  { name: "Italienisch",  kurz: "I"  },
    franzoesisch: { name: "Französisch",  kurz: "F"  },
    deutsch:      { name: "Deutsch",      kurz: "D"  }
  },
  themen: [
    {
      id: "lorenz-englisch-sa-2027-01",
      kind: "lorenz",
      fach: "englisch",
      titel: "2. Englisch-Schularbeit",
      art: "Schularbeit",
      datum: "2027-01-08",
      hinweis: "Jeden Tag ein Punkt aus dem Lernplan, dazu 5 Minuten Vokabeltrainer Unit 3 und 4. Bei jeder Zeit-Aufgabe zuerst das Signalwort suchen.",
      datei: "themen/lorenz-englisch-sa-2027-01.html",
      kurz: "Way to go 5, Unit 3 (Learning and Teaching) und Unit 4 (Eat, sleep, repeat): Mixed tenses, modal verbs, comparative & superlative mit Sofort-Korrektur, Schulsysteme UK/US/Austria, Essen bestellen, Ratschläge, Schlaf, Blog-Kommentar mit Beispiel und Korrektur durch Claude, Tipps für Listening und Reading, Probe-Schularbeit.",
      kapitel: [
        ["plan", "Lernplan", "bis 8.1. zum Abhaken"],
        ["tenses", "Mixed tenses", "Signalwort-Tabelle und 70 Sätze"],
        ["modal", "Modal verbs", "must, have to, mustn't, should …"],
        ["comp", "Comparative & superlative", "Regeln und Übung"],
        ["unit3", "Unit 3", "Schulsysteme, Phrasen, Lernmethoden"],
        ["unit4", "Unit 4", "Bestellen, Ratschläge, Schlaf, Lückentexte"],
        ["blog", "Blog comment", "Aufbau, 3 Aufgaben mit Beispiel"],
        ["rl", "Lesen & Hören", "Tipps"],
        ["test", "Probe-Schularbeit", "24 Zufallsaufgaben"]
      ]
    },
    {
      id: "lorenz-deutsch-pointen-detektiv",
      kind: "lorenz",
      fach: "deutsch",
      titel: "Pointen-Detektiv: 3 echte Geschichten",
      art: "Übung",
      hinweis: "Höchstens 50 Minuten. Keine ganze Inhaltsangabe, nur 4 Detektiv-Fragen und der Kern in 3 Sätzen.",
      datei: "themen/lorenz-deutsch-pointen-detektiv.html",
      kurz: "Den Kern einer Geschichte und die Pointe erkennen: Borchert „Nachts schlafen die Ratten doch“ und „Die drei dunklen Könige“, Hebel „Kannitverstan“. Mit Eingabefeldern, Lösungen und Vergleich aller Pointen.",
      kapitel: [
        ["sorum", "So geht's", "4 Detektiv-Fragen, Zeitplan"],
        ["ratten", "Nachts schlafen die Ratten doch", "Notlüge aus Fürsorge"],
        ["koenige", "Die drei dunklen Könige", "Pointe im Titel"],
        ["kannit", "Kannitverstan", "Missverständnis"],
        ["vergleich", "Vergleich", "6 Pointen im Überblick"]
      ]
    },
    {
      id: "lorenz-deutsch-inhaltsangabe",
      kind: "lorenz",
      fach: "deutsch",
      titel: "Deutsch-Schularbeit: Inhaltsangabe",
      art: "Schularbeit",
      hinweis: "Merk dir die 4 K für den Hauptteil: Kette, Kurz, Konjunktionen, Konjunktiv, alles im Präsens. Einmal die Übungsgeschichte selbst zusammenfassen und mit der Musterlösung vergleichen.",
      datei: "themen/lorenz-deutsch-inhaltsangabe.html",
      kurz: "Inhaltsangabe zu einer Kurzgeschichte (ca. 250 Wörter): genau lesen in 3 Durchgängen, Hauptteil-Rezept in 5 Schritten, Streuselschnecke zerlegt, Wortkiste, Übungsgeschichte mit Musterlösung, Übungen, Beistriche, Fachbegriffe, Textbausteine und Probetest.",
      kapitel: [
        ["ueberblick", "Überblick", "Einleitung, Hauptteil, Schluss"],
        ["lesen", "Genau lesen", "3 Durchgänge, Sinnabschnitte, markieren, Pointe"],
        ["rezept", "Hauptteil-Rezept", "5 Schritte und die 4 K"],
        ["beispiel", "Beispiel Streuselschnecke", "Gerüst und Sätze nebeneinander"],
        ["wortkiste", "Wortkiste", "Verbindungswörter und Satzanfänge"],
        ["geschichte", "Übungsgeschichte", "„Der Fensterplatz“ mit Musterlösung"],
        ["uebungen", "Übungen", "Verbindungswörter, indirekte Rede, Hauptteil ja oder nein"],
        ["beistrich", "Beistriche", "6 Regeln mit Übung"],
        ["begriffe", "Fachbegriffe", "18 Karteikarten zur Erzähltextanalyse"],
        ["bausteine", "Textbausteine", "die Lücken vom Arbeitsblatt ausgefüllt"],
        ["plan", "Plan für die Schularbeit", "Zeiteinteilung und Checkliste"],
        ["test", "Probetest", "12 Zufallsfragen"]
      ]
    },
    {
      id: "lorenz-italienisch-fragewoerter-verben",
      kind: "lorenz",
      fach: "italienisch",
      titel: "Italienisch: Fragewörter und Verben",
      art: "Übung",
      hinweis: "Kurz und oft üben: 5 Minuten Übungen, dann 5 Minuten Vokabeltrainer. Ziel im Test: 10 von 12.",
      datei: "themen/lorenz-italienisch-fragewoerter-verben.html",
      kurz: "Die 10 Fragewörter mit Beispielen und Aussprache, Verben auf -are und -ere, essere, stare, fare, bere und chiamarsi mit Eselsbrücken, die 4 typischen Fallen, Übungen zum Einsetzen, Konjugations-Turbo und Test.",
      kapitel: [
        ["fragen", "Fragewörter", "come, chi, dove, di dove, cosa, che, qual, quanto/quanti, quando, perché"],
        ["verben", "Verben auf -are und -ere", "Endungs-Rap, -ere mit e-Brille, deine 9 Verben"],
        ["unregel", "Unregelmäßige Verben", "essere, stare, fare, bere, chiamarsi; essere oder stare?"],
        ["fallen", "Die 4 typischen Fallen", "mi chiamo/sono/ho/abito, prende statt prenda, voi -ate"],
        ["tipps", "Übetipps", "laut, kurz, oft, Frage-Pingpong"],
        ["ueben-f", "Übung Fragewörter", "17 Sätze"],
        ["ueben-v", "Übung Verben einsetzen", "28 Sätze, je 10 pro Runde"],
        ["tabelle", "Konjugations-Turbo", "alle 6 Formen eines zufälligen Verbs"],
        ["test", "Test", "12 Zufallsfragen"]
      ]
    },
    {
      id: "elsa-geschichte-2026-12",
      kind: "elsa",
      fach: "geschichte",
      titel: "Geschichte-Test: Erster Weltkrieg und Zwischenkriegszeit",
      art: "Test",
      datum: "2026-12-10",
      hinweis: "Ereignisse, Begriffe und Zusammenhänge erklären können. Auch die Infos unter den Bildern im Buch lernen! Abbildungen und Karten beschreiben und interpretieren.",
      datei: "themen/elsa-geschichte-2026-12.html",
      kurz: "Vom großen Ganzen ins Detail: die Geschichte 1914–1934 in 60 Sekunden, Zeitstrahl, 9 Kapitel in drei Stufen mit Merkhilfen und Verknüpfungen, alle 57 Begriffe als Lernkarten, 8 Personen, Zeitreise-Spiel und Probetest.",
      kapitel: [
        ["ueberblick", "Die ganze Geschichte in 60 Sekunden", "7 Sätze, Domino-Kette, die vier „Jahreszeiten“"],
        ["zeitstrahl", "Zeitstrahl 1914–1934", "alle Ereignisse zum Antippen, 9 Jahreszahlen als Anker"],
        ["k1", "Der Weg in den Krieg", "Ursachen und Anlass, Sarajevo, Bündnisse, Kriegsziele, Schlieffenplan"],
        ["k2", "Die Schrecken des modernen Kriegs", "Fronten, Stellungskrieg, Verdun, neue Waffen, Heimatfront, USA 1917"],
        ["k3", "Kriegsende und Folgen für Österreich", "Karl I., 14 Punkte, Republik 12.11.1918, Saint-Germain, Versailles"],
        ["k4", "Europa: neue Staaten", "9 neue Staaten, Zerfall Österreich-Ungarns, Karten interpretieren"],
        ["k5", "Österreich nach 1918", "6 Probleme, die drei politischen Lager, Koalition"],
        ["k6", "Wahlplakate untersuchen", "Methode und die drei Plakate mit Deutung"],
        ["k7", "Inflation", "Warenkorb, Verbraucherpreisindex, Hyperinflation 1922, Schilling 1925"],
        ["k8", "Die Wirtschaftsmacht USA", "Goldene 20er, Börsenkrach 1929, Weltwirtschaftskrise, New Deal, Keynes"],
        ["k9", "Der Weg in den Bürgerkrieg", "Schattendorf, Justizpalast, Dollfuß, Bürgerkrieg 1934, Vaterländische Front"],
        ["personen", "Die 8 Personen", "mit Merk-Haken"],
        ["begriffe", "Die 57 Begriffe", "Lernkarten mit Fortschritt"],
        ["zeitreise", "Zeitreise-Spiel", "24 Ereignisse den Jahren zuordnen"],
        ["probetest", "Probetest", "15 Zufallsfragen + 2 Erklär-Aufgaben"]
      ]
    },
    {
      id: "elsa-franzoesisch-sa-2027-01",
      kind: "elsa",
      fach: "franzoesisch",
      titel: "2. Französisch-Schularbeit",
      art: "Schularbeit",
      datum: "2027-01-08",
      hinweis: "Jeden Tag ein Punkt aus dem Lernplan, dazu 5 Minuten Vokabeltrainer (Lektion „Schularbeit 8.1.2027“). Am 7.1. die Probe-Schularbeit.",
      datei: "themen/elsa-franzoesisch-sa-2027-01.html",
      kurz: "Adjektive (Stellung, Endung, beau/nouveau/vieux/fou), ce/cet/cette/ces und se/ses/c'est, qui/que/où, Verben im Präsens mit Verneinung, Wörter zu Rentrée, Schule, Portrait und Look. Alle Arbeitsblätter mit Sofort-Korrektur, Übersetzungen und Texte mit Musterlösung und Korrektur durch Claude.",
      kapitel: [
        ["plan", "Lernplan", "bis 8.1. zum Abhaken"],
        ["adj", "Adjektive", "Regeln, Sonderformen, 2 Übungen"],
        ["demo", "ce, cet, cette, ces", "und die Verwechsler se, ses, c'est"],
        ["rel", "qui, que, où", "Regel und 2 Übungen"],
        ["verbes", "Verben", "Karten, Verb-Trainer, 74 Sätze"],
        ["voc", "Wörter", "Schule, Portrait, Gefühle im Satz"],
        ["textes", "Lückentexte", "Rentrée, Mon look, Ma vie d'école"],
        ["med", "Mediation", "Les Héritiers"],
        ["trad", "Übersetzen", "55 Sätze und Wortgruppen"],
        ["ecrire", "Text schreiben", "Ma rentrée, Portrait, Mon look"],
        ["test", "Probe-Schularbeit", "25 Zufallsaufgaben"]
      ]
    },
    {
      id: "elsa-franzoesisch-coach",
      kind: "elsa",
      fach: "franzoesisch",
      titel: "Français avec Elsa: deine tägliche Mission",
      art: "Täglich",
      hinweis: "Jeden Tag ca. 10 Minuten Mission + 5 Minuten Vokabeltrainer. Jede erfüllte Mission bringt eine neue Postkarte!",
      datei: "franzoesisch/index.html",
      kurz: "Wiederholung der Grammatik aus dem 2. Lernjahr (Découvertes), Hören, Lesen und Ausdruck des Tages, mit Sternen, Serien, Postkarten-Sammlung und Belohnungsziel. Der Vokabeltrainer ist eingebaut.",
      kapitel: []
    },
    {
      id: "lorenz-physik-bewegungen-2026-12",
      kind: "lorenz",
      fach: "physik",
      titel: "Physik-Test: Bewegungen",
      art: "Test",
      datum: "2026-12-10",
      hinweis: "Welche Formel passt? Jeden Tag eine Runde Schubladen-Trainer (Kapitel Formel-Schubladen), dann die Test-Nachbereitung.",
      datei: "themen/lorenz-physik-bewegungen-2026-12.html",
      kurz: "Alle 10 Themen: von der gleichförmigen Bewegung über Fall, Bremsweg und Würfe bis zu Newtons Axiomen. Mit Wurf-Simulator, Bremsweg-Rechner, Rechenaufgaben mit Lösungen, Formelkarte und Probetest.",
      kapitel: [
        ["formelsystem", "🗂️ Formel-Schubladen", "welche Formel passt? 4 Schubladen mit Signalwörtern und Trainer"],
        ["nachbereitung", "📝 Test-Nachbereitung (10.12.)", "alle 8 Aufgaben Schritt für Schritt, Fehleranalyse, 5 Test-Regeln, Zwillingsaufgaben"],
        ["gleichfoermig", "Gleichförmige Bewegung", "v = s/t, Umrechnen km/h ↔ m/s, Bezugssystem"],
        ["diagramme", "t-s- und t-v-Diagramm", "Steigung = Geschwindigkeit, Fläche = Weg"],
        ["beschleunigt", "Gleichmäßig beschleunigt", "a = Δv/Δt, v = a·t, s = a·t²/2"],
        ["fall", "Fallbeschleunigung", "g ≈ 9,81 m/s², freier Fall, Wurf nach oben, Reaktionszeit"],
        ["bremsweg", "Bremsweg", "s = v²/(2a), quadratisch, Anhalteweg, Rechner"],
        ["luft", "Luftwiderstand", "ungleichmäßig beschleunigt, Endgeschwindigkeit"],
        ["vektoren", "Skalare und Vektoren", "Pfeile addieren, Pythagoras, Fluss-Aufgabe"],
        ["unabhaengig", "Unabhängigkeitsprinzip", "→ und ↓ getrennt rechnen"],
        ["horizontal", "Waagrechter Wurf", "Fallzeit aus der Höhe, Weite, Aufprall, Simulator"],
        ["newton", "Newtonsche Axiome und Kräfte", "Trägheit, F = m·a, actio = reactio, Gewichtskraft"],
        ["spick", "Formelkarte", "alle Formeln zum Auswendiglernen"],
        ["probetest", "Probetest", "15 gemischte Zufallsfragen"]
      ]
    },
    {
      id: "elsa-geografie-europa-2026-12",
      kind: "elsa",
      fach: "geografie",
      titel: "GWB-Test: Europa, Klimavielfalt und die EU",
      art: "Test",
      hinweis: "Wichtig laut Notizen: Begriffe erklären, Klimadiagramm beschreiben, Richtig/Falsch mit Ausbessern, Werte der EU mit Beispiel, Karikatur.",
      datei: "themen/elsa-geografie-europa-2026-12.html",
      kurz: "Wo Europa beginnt und endet, Klimavielfalt mit Mindmap und Klimadiagrammen, kulturelle Vielfalt, Entstehung und Werte der EU. Mit Begriffe-Karten, Richtig/Falsch-Training und Probetest.",
      kapitel: [
        ["abgrenzung", "Wo beginnt und endet Europa?", "Eurasien, Grenzen im Norden, Westen, Süden und Osten (Ural, Kaspisches Meer, Kaukasus)"],
        ["klima", "Klimavielfalt (Mindmap)", "Polare Zone, gemäßigte Zone, Subtropen, Westwindzone, Golfstrom, Klimawandel"],
        ["diagramm", "Klimadiagramm beschreiben", "5 Schritte, arid/humid, Amplitude; Brest, Wien, Moskau, Athen im Vergleich"],
        ["kultur", "Kulturelle Vielfalt", "Sprachfamilien, Religionen und Konfessionen, Amtssprache, Sprachinsel"],
        ["eu", "Entstehung der EU", "Warum, Römische Verträge 1957, Gründungsstaaten, Österreich 1995, 2004, Brexit, Abkürzungen, Karikatur"],
        ["werte", "Werte und Ziele der EU", "6 Bereiche der Grundrechte-Charta mit Beispielen, Gefahren, Karikatur"],
        ["begriffe", "Begriffe erklären", "16 Begriffe aus dem Teststoff als Karten"],
        ["richtigfalsch", "Richtig oder falsch?", "15 Aussagen mit Ausbessern"],
        ["probetest", "Probetest", "15 gemischte Zufallsfragen"]
      ]
    },
    {
      id: "lorenz-geografie-geotest-2026-12",
      kind: "lorenz",
      fach: "geografie",
      titel: "Geo-Test: Welten, BRICS, Kulturerdteile, Karten, Gradnetz, Zeitzonen",
      art: "Test",
      datum: "2026-12-01",
      hinweis: "Atlas mitnehmen!",
      datei: "themen/lorenz-geografie-geotest-2026-12.html",
      kurz: "Alle Themen für den Geo-Test: einfach erklärt, mit Hintergrund, Lorenz' Mitschrift mit Korrekturen, Videos, Mini-Tests und einem Probetest.",
      kapitel: [
        ["welten", "Gliederung der Erde in „Welten“", "1./2./3. Welt, NIC/LDC/LLDC, HDI und BIP pro Kopf, die 5 Welten, Hunger und Bildung, Karikatur M4"],
        ["brics", "BRICS", "Wer dazugehört, wie es entstanden ist, was die Staaten wollen, Karikatur „BRICS“"],
        ["disparitaeten", "Globale Disparitäten", "Geodeterminismus, Modernisierungs- und Dependenztheorie, Hilfe zur Selbsthilfe"],
        ["kulturerdteile", "Kulturerdteile", "Kriterien, die 10 Kulturerdteile, Kritik, Fukuyama und Huntington"],
        ["abbildungen", "Abbildungen der Erde", "Satelliten- und Luftbilder, geostationäre Umlaufbahn, GPS und Galileo"],
        ["karten", "Merkmale und Arten von Karten", "verkleinert, verebnet, generalisiert, Signaturen; Kartenarten; Maßstab"],
        ["gradnetz", "Gradnetz & Atlas", "Breiten- und Längenkreise, Koordinaten lesen, mit dem Atlas arbeiten"],
        ["zeitzonen", "Zeitzonen", "15° pro Stunde, nach Osten vor, nach Westen zurück, Datumsgrenze, Rechner"],
        ["probetest", "Probetest", "15 gemischte Zufallsfragen aus allen Kapiteln"]
      ]
    }
  ]
};
