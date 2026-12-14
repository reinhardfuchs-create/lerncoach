/* Lerncoach – Inhaltsverzeichnis
   Neue Lernthemen hier eintragen. Jede Lernseite liegt als eigene Datei im Ordner „themen/“.
   kind: lorenz | elsa · fach: Schlüssel aus „faecher“ · datum: Test/Schularbeit (JJJJ-MM-TT) */
window.LERNCOACH = {
  stand: "2026-12-14",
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
      hinweis: "Formeln merken: zuerst das Formel-System (Leiter, Dreiecke, Schubladen), jeden Tag 3 Minuten Karteikasten und eine Runde Schubladen-Trainer. Danach die Test-Nachbereitung.",
      datei: "themen/lorenz-physik-bewegungen-2026-12.html",
      kurz: "Alle 10 Themen: von der gleichförmigen Bewegung über Fall, Bremsweg und Würfe bis zu Newtons Axiomen. Mit Wurf-Simulator, Bremsweg-Rechner, Rechenaufgaben mit Lösungen, Formelkarte und Probetest.",
      kapitel: [
        ["formelsystem", "🧭 Formel-System", "1 Leiter (F → a → v → s), 3 Dreiecke, Merkbilder, 4 Schubladen, Karteikasten, Schubladen-Trainer"],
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
