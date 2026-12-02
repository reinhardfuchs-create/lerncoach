/* Lerncoach – Inhaltsverzeichnis
   Neue Lernthemen hier eintragen. Jede Lernseite liegt als eigene Datei im Ordner „themen/“.
   kind: lorenz | elsa · fach: Schlüssel aus „faecher“ · datum: Test/Schularbeit (JJJJ-MM-TT) */
window.LERNCOACH = {
  stand: "2026-12-02",
  kinder: [
    { id: "lorenz", name: "Lorenz", farbe: "#0e4a6e", faecher: ["geografie", "physik", "mathematik", "englisch", "italienisch", "deutsch"] },
    { id: "elsa",   name: "Elsa",   farbe: "#9a2f5a", faecher: ["mathematik", "englisch", "franzoesisch", "deutsch", "geografie"] }
  ],
  faecher: {
    geografie:    { name: "Geografie",    kurz: "GW" },
    physik:       { name: "Physik",       kurz: "Ph" },
    mathematik:   { name: "Mathematik",   kurz: "M"  },
    englisch:     { name: "Englisch",     kurz: "E"  },
    italienisch:  { name: "Italienisch",  kurz: "I"  },
    franzoesisch: { name: "Französisch",  kurz: "F"  },
    deutsch:      { name: "Deutsch",      kurz: "D"  }
  },
  themen: [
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
      hinweis: "Rechenaufgaben: Gegeben, Gesucht, Formel, Rechnung, Antwort mit Einheit. km/h immer zuerst in m/s umrechnen!",
      datei: "themen/lorenz-physik-bewegungen-2026-12.html",
      kurz: "Alle 11 Themen: von der gleichförmigen Bewegung über Fall, Bremsweg und Würfe bis zu Newtons Axiomen. Mit Wurf-Simulator, Bremsweg-Rechner, Rechenaufgaben mit Lösungen, Formelkarte und Probetest.",
      kapitel: [
        ["gleichfoermig", "Gleichförmige Bewegung", "v = s/t, Umrechnen km/h ↔ m/s, Bezugssystem"],
        ["diagramme", "t-s- und t-v-Diagramm", "Steigung = Geschwindigkeit, Fläche = Weg"],
        ["beschleunigt", "Gleichmäßig beschleunigt", "a = Δv/Δt, v = a·t, s = a·t²/2"],
        ["fall", "Fallbeschleunigung", "g ≈ 9,81 m/s², freier Fall, Wurf nach oben, Reaktionszeit"],
        ["bremsweg", "Bremsweg", "s = v²/(2a), quadratisch, Anhalteweg, Rechner"],
        ["luft", "Luftwiderstand", "ungleichmäßig beschleunigt, Endgeschwindigkeit"],
        ["vektoren", "Skalare und Vektoren", "Pfeile addieren, Pythagoras, Fluss-Aufgabe"],
        ["unabhaengig", "Unabhängigkeitsprinzip", "→ und ↓ getrennt rechnen"],
        ["horizontal", "Waagrechter Wurf", "Fallzeit aus der Höhe, Weite, Aufprall, Simulator"],
        ["schief", "Schiefer Wurf", "45°, Sport-Winkel, PhET-Simulation"],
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
