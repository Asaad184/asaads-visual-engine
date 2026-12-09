# ASAADS VISUAL ENGINE 01

Das Deutsch-Lernstudio setzt die gelösten Arbeitsblätter AS 3 und AS 7 mit Systemschrift und hellem oder dunklem Modus um.

## Starten und bereitstellen

Entpacke das ZIP. Stelle den Inhalt des Ordners `asaads-visual-engine` auf einem statischen Webserver bereit. Die Startseite ist `index.html`. Es gibt keinen Build-Schritt und keine Server-Abhängigkeiten.

Für einen lokalen Test im Projektordner eignet sich `python3 -m http.server 3000`. Öffne anschließend `http://localhost:3000`. Über HTTP funktionieren auch der Videountertitel und die seitenbezogenen PDF-Links im Rahmen der Browserunterstützung. Grafik, Video, Schrift und Arbeitsblätter liegen lokal im Paket. Externe Links lassen sich mit Internetverbindung öffnen.

In dieser Fassung lagen die Schulmaterialien als eine gelöste PDF mit 25 Seiten vor. Das Lernstudio ist eine eigenständige Website.

## Inhalte und Bedienung

| Modul | Originalseiten | Visuelle Erklärung |
| --- | --- | --- |
| Bewerbungshilfen im Internet | 01–03 | Schrittfolge von der Bewerbung zum Vorstellungsgespräch |
| Anredepronomen: Anrede im Brief und in einer E-Mail | 07–12, 14 | Drei Bedeutungen von „sie/Sie“ und Deklinationstabelle |
| Der Einstellungstest | 18–21 | Vergleich der Aufgabentypen |
| Wie schreibe ich ein Anschreiben? | 04–06 | Anklickbare Bereiche des Briefs |
| Der Lebenslauf | 15–17 | Anklickbare Rubriken und umkehrbare Reihenfolge der Schulstationen |
| Eine E-Mail beantworten | 13 | Ablauf von der eingegangenen Nachricht zur Antwort |
| das oder dass.... ? | 22–25 | Vier Wortarten und Ersatzprobe |

- Die Übungsfragen geben sofort Rückmeldung und zählen ein Modul beim Beenden der Übung als abgeschlossen. Fehleranalyse und Fortschrittsanzeige übernehmen beantwortete Quiz- und Prüfungsfragen. Die zusätzlichen Arbeitsblatt-Trainings zeigen ihre Ergebnisse innerhalb der jeweiligen Aufgabe.
- Die Prüfungssimulation übernimmt die sechs Schreibweisen von S. 20 und die zwanzig Korrekturaufgaben und drei Satzgrammatikfragen von S. 21. Die schriftlichen und Satzgrammatik-Aufgaben sind in getrennten Testabschnitten organisiert. Die Zeitvorgaben fünf und zehn Minuten stammen aus den Arbeitsblättern. Satzgrammatik hat dort kein angegebenes Zeitlimit.
- Schreibaufgaben enthalten einen lokalen Entwurf, eine Selbstprüfung und die schulische Musterlösung oder ihren Seitenverweis. Für das Arbeitsblatt-Training und die Quizfragen wird die Schreibweise wie in der Quelle ausgewertet.
- Unter „Lernkarten“ gibt es 273 Karten in sieben Themen. „Üben“ zeigt jeweils eine Frage, „Nachschlagen“ durchsucht Fragen und Lösungen. Über „Kartentyp“ lassen sich die 261 Original-Lösungen oder die 12 Grundwissenskarten auswählen. „Offene Karten“ beschränkt die Ansicht auf noch zu übende Karten.
- Lernkarten, Entwürfe, Quiz- und Prüfungsergebnisse sowie der laufende Test werden im aktuellen Browser gespeichert. Beim Wechsel zu einer anderen Adresse oder beim Löschen des Browser-Speichers steht dieser Stand dort separat beziehungsweise nicht mehr zur Verfügung.
- Über das Bewegungssymbol in der Kopfzeile lässt sich die automatische Bewegung ausschalten. Die Einstellung des Betriebssystems für reduzierte Bewegung wird berücksichtigt. Jedes Modul hat ein deutsches Lernvideo mit Untertiteln, eine separate Hörfassung und einen gemeinsamen Lesetext. Alle Medien liegen lokal im Projekt.
- Die Original-PDF enthält Lösungen. Aufgaben in der Website bieten eine Eingabe oder Auswahl, bevor sie die Rückmeldung zeigen.

Medien und Lizenzen stehen in [MEDIA-LIZENZEN.md](MEDIA-LIZENZEN.md).

## Lösungen im Wortlaut

In jedem Modul führt „Blaue Original-Lösungen“ zu den Antworten, Notizen und Markierungen der zugehörigen PDF-Seiten. In den Arbeitsblatt-Trainings und in den Prüfungsrückmeldungen sind die passenden Original-Lösungen verlinkt. Unter „Quellen & Lizenzen“ steht die Prüfliste für alle 25 Seiten. Die Textfassungen übernehmen den Wortlaut, die Reihenfolge innerhalb der Aufgaben und die Bedeutung der Markierungen. Zeilen können auf kleinen Bildschirmen neu umbrechen. Der Zählansatz steht in [BLAU-AUDIT.md](BLAU-AUDIT.md).

Der Schalter mit dem Mond schaltet auf den Dunkelmodus um. Die Website übernimmt zunächst die Einstellung des Betriebssystems und speichert eine eigene Wahl im Browser. Die Grundfarben für Tomatenrot, Salbeigrün und beide Oberflächen stehen am Anfang von `style.css`. Leichte Tönungen und kontraststärkere Varianten leiten sich aus diesen Werten ab.

## Dateien zur Medienproduktion

`tools/extract-blue.py` erstellt mit PyMuPDF die webfähigen Original-Lösungen, die PDF-Lernkarten und das Prüfprotokoll. `tools/media-script.json` enthält die Sprechertexte. `tools/render-media.py` rendert die Medien mit Python, Pillow, Piper und FFmpeg und erwartet den lokalen Pfad zum Thorsten-Modell als Argument. Die Werkzeuge zur Medienproduktion werden für die Bereitstellung der fertigen Website nicht benötigt.
