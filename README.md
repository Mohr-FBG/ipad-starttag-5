# iPad-Starttag Klasse 5 · FBG Schwerte

Interaktives Material für den Einführungstag der iPads in Klasse 5 (6 Unterrichtsstunden, durchgeführt von den beiden Klassenleitungen).

**Für die Kinder:** `index.html` – sieben Missionen mit Quiz, Abzeichen und Geheimcodes bis zum iPad-Führerschein.
**Für Lehrkräfte:** eigener Bereich unter `lehrkraefte/` (wird von den Schülerseiten nicht verlinkt): `lehrkraefte/index.html` – Übersicht mit QR-Code und Codes, `lehrkraefte/handreichung.html` – Checkliste, Ablaufplan, Rollen, Vorbereitung, WLAN-/Passwortlösung, Hilfe bei Problemen, Elternbrief, `lehrkraefte/laufzettel.html` – Laufzettel und Klassenliste zum Drucken.

| Seite | Inhalt |
|---|---|
| `m1-hallo-ipad.html` | Tasten, gemeinsam ins WLAN, Apps im Vollbildmodus, IServ „Lokales Netzwerk“, iPad-Regeln |
| `m2-gesten.html` | Gesten-Trainer mit Stoppuhr (Tippen, Doppeltippen, Halten, Wischen, Ziehen, Zoomen, Drehen), Systemgesten, Kontrollzentrum |
| `m3-passwoerter.html` | Welche Passwörter es gibt, Merksatz-Trick, Apple-App „Passwörter“ |
| `m4-outlook.html` | Microsoft-Anmeldung, Mails lesen/antworten, Antworten vs. Allen antworten, wann eine Mail an Lehrkräfte, Phishing |
| `m5-teams.html` | Teams, Listenansicht, Glocke, Beiträge, Aufgaben abgeben, Teams-Regeln |
| `m6-onenote.html` | Kursnotizbuch (drei Bereiche), erste Heftseite, Zeichnen, Kamera, Material holen/Austeilen |
| `m7-webuntis.html` | Untis Mobile per SSO, Vertretungen, Raumänderungen, Abwesenheiten |
| `fuehrerschein.html` | Abschlussprüfung, Führerschein als Bildschirmfoto in OneNote (und optional Teams) |
| `extra-onedrive.html` | Freiwillige Extra-Mission OneDrive: Cloud, Ordner, Hochladen, Dateinamen (zählt nicht für den Führerschein) |
| `profi.html` | Profi-Zone für Schnelle (per Code gesperrt) |

## Anpassen
- Schulspezifische Angaben (WLAN-Name, IServ-Adresse, Aufbau der Mailadressen): `assets/config.js`
- Quizfragen und Codes: Block `window.QUIZ` am Ende jeder Missionsseite (die richtige Antwort steht jeweils an erster Stelle, `c:0`; die Reihenfolge wird beim Anzeigen gemischt)

## Technik
Reines HTML/CSS/JavaScript, keine Anmeldung, keine Datenübertragung. Fortschritt wird nur lokal im Browser des iPads gespeichert (localStorage). Veröffentlichung über GitHub Pages (Settings → Pages → Branch `main`, Ordner `/`).
