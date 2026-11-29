/* Lerncoach – Inhaltsverzeichnis
   Neue Lernthemen hier eintragen. Jede Lernseite liegt als eigene Datei im Ordner „themen/“.
   kind: lorenz | elsa · fach: Schlüssel aus „faecher“ · datum: Test/Schularbeit (JJJJ-MM-TT) */
window.LERNCOACH = {
  stand: "2026-11-29",
  kinder: [
    { id: "lorenz", name: "Lorenz", farbe: "#0e4a6e", faecher: ["geografie", "mathematik", "englisch", "italienisch", "deutsch"] },
    { id: "elsa",   name: "Elsa",   farbe: "#9a2f5a", faecher: ["mathematik", "englisch", "franzoesisch", "deutsch", "geografie"] }
  ],
  faecher: {
    geografie:    { name: "Geografie",    kurz: "GW" },
    mathematik:   { name: "Mathematik",   kurz: "M"  },
    englisch:     { name: "Englisch",     kurz: "E"  },
    italienisch:  { name: "Italienisch",  kurz: "I"  },
    franzoesisch: { name: "Französisch",  kurz: "F"  },
    deutsch:      { name: "Deutsch",      kurz: "D"  }
  },
  themen: [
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
