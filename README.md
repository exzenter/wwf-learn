# Words with Friends - Englisch Lernspiel

Ein Scrabble-ähnliches Wortspiel mit **Live-Übersetzung** ins Deutsche. Perfekt für deutsche Muttersprachler, die spielerisch Englisch lernen wollen!

## 🎮 Spielanleitung

### Ziel des Spiels
Bilde englische Wörter auf dem Spielbrett und sammle Punkte. Die deutsche Übersetzung wird dir dabei live angezeigt - so lernst du nebenbei neue Vokabeln!

### Spielablauf

1. **Starten**: Öffne `index.html` im Browser
2. **Spieler 1 beginnt** (erkennbar am goldenen Rahmen)
3. **Buchstaben ziehen**: Ziehe Buchstaben von deinem Rack auf das Spielbrett (Drag & Drop)
4. **Erstes Wort**: Das erste Wort muss über den Stern (★) in der Mitte gehen
5. **Wort abgeben**: Klicke auf "Wort abgeben" um Punkte zu bekommen
6. **Spieler wechseln**: Nach jedem Zug ist der andere Spieler dran

### Steuerung

| Button | Funktion |
|--------|----------|
| **Wort abgeben** | Gibt das gelegte Wort ab und zählt Punkte |
| **Zurücknehmen** | Nimmt alle gelegten Buchstaben zurück |
| **Mischen** | Mischt die Buchstaben in deinem Rack |
| **Passen** | Überspringe deinen Zug |

### Spielregeln

- Wörter müssen **mindestens 2 Buchstaben** lang sein
- Wörter müssen **horizontal oder vertikal** verlaufen
- Ab dem zweiten Wort muss jedes neue Wort an bestehende Buchstaben **anschließen**
- Nur **gültige englische Wörter** werden akzeptiert

### Bonusfelder

| Feld | Farbe | Bonus |
|------|-------|-------|
| **TW** | Rot | Dreifacher Wortwert |
| **DW** | Pink | Doppelter Wortwert |
| **TL** | Dunkelblau | Dreifacher Buchstabenwert |
| **DL** | Hellblau | Doppelter Buchstabenwert |

### Punktewerte der Buchstaben

- **1 Punkt**: A, E, I, L, N, O, R, S, T, U
- **2 Punkte**: D, G
- **3 Punkte**: B, C, M, P
- **4 Punkte**: F, H, V, W, Y
- **5 Punkte**: K
- **8 Punkte**: J, X
- **10 Punkte**: Q, Z

**Bonus**: 35 Extra-Punkte wenn du alle 7 Buchstaben in einem Zug verwendest!

## 🇩🇪 Live-Übersetzung

Das Besondere: Während du ein englisches Wort legst, siehst du **sofort die deutsche Übersetzung**!

Beispiel:
- Du legst: **C-A-T**
- Du siehst: **KATZE**

So baust du spielerisch deinen englischen Wortschatz auf!

## 📁 Projektstruktur

```
word-with-friends-learn/
├── index.html          # Hauptseite
├── README.md           # Diese Anleitung
├── css/
│   └── styles.css      # Styling
└── js/
    ├── config.js       # Spielkonfiguration
    ├── dictionary.js   # Englisches Wörterbuch
    ├── translation.js  # Übersetzungs-API
    └── game.js         # Spiellogik
```

## 🚀 Starten

1. Öffne `index.html` in einem modernen Browser (Chrome, Firefox, Edge)
2. Spiele zu zweit am gleichen Bildschirm
3. Viel Spaß beim Englisch lernen!

## 🔧 Technische Details

- Reine HTML/CSS/JavaScript - keine Frameworks nötig
- Übersetzung via arML API (primär) und MyMemory API (Fallback)
- Funktioniert offline (außer Übersetzung)
- Responsives Design für Desktop und Tablet
