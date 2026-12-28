# iPad-Starttag Klasse 5 · FBG Schwerte

Interaktives Material für den Einführungstag der iPads in Klasse 5 (6 Unterrichtsstunden, durchgeführt von den beiden Klassenleitungen).

**Für die Kinder:** `index.html` – sieben Missionen mit Quiz, Abzeichen und Geheimcodes bis zum iPad-Führerschein.
**Für Lehrkräfte:** eigener Bereich unter `lehrkraefte/` (wird von den Schülerseiten nicht verlinkt): `lehrkraefte/index.html` – Übersicht mit QR-Code und Codes, `lehrkraefte/handreichung.html` – Checkliste, Ablaufplan, Rollen, Vorbereitung, WLAN-/Passwortlösung, Hilfe bei Problemen, Elternbrief, `lehrkraefte/laufzettel.html` – Laufzettel und Klassenliste zum Drucken.

| Seite | Inhalt |
|---|---|
| `vorab-passwort.html` | Vorbereitungsstunde ca. 1 Woche vorher: sicheres Passwort, IServ-Startpasswort ändern |
| `m1-hallo-ipad.html` | Tasten, sperren/ausschalten, WLAN, Seite auf den Home-Bildschirm, iPad-Regeln |
| `m2-gesten.html` | Gesten-Trainer mit Stoppuhr (Tippen, Doppeltippen, Halten, Wischen, Ziehen, Zoomen, Drehen), Systemgesten, Kontrollzentrum |
| `m3-outlook.html` | Microsoft-Anmeldung, Mails lesen/antworten/schreiben, gute Mail, Phishing |
| `m4-teams.html` | Teams, Kanäle, Beiträge, Aufgaben abgeben, Teams-Regeln |
| `m5-onenote.html` | Kursnotizbuch (drei Bereiche), erste Heftseite, Zeichnen, Bilder |
| `m6-onedrive.html` | Cloud, Ordner, Hochladen, Dateinamen, Dateien-App |
| `fuehrerschein.html` | Abschlussprüfung und Führerschein als Bildschirmfoto für Teams |

## Anpassen
- Schulspezifische Angaben (WLAN-Name, IServ-Adresse, Aufbau der Mailadressen): `assets/config.js`
- Quizfragen und Codes: Block `window.QUIZ` am Ende jeder Missionsseite (die richtige Antwort steht jeweils an erster Stelle, `c:0`; die Reihenfolge wird beim Anzeigen gemischt)

## Technik
Reines HTML/CSS/JavaScript, keine Anmeldung, keine Datenübertragung. Fortschritt wird nur lokal im Browser des iPads gespeichert (localStorage). Veröffentlichung über GitHub Pages (Settings → Pages → Branch `main`, Ordner `/`).
